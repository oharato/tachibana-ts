import axios from 'axios';
import * as fs from 'fs';
import * as path from 'path';
import * as cheerio from 'cheerio';
import * as iconv from 'iconv-lite';
import { CONFIG } from './config';
import { createTurndownService } from './utils/turndown-service';
import { DomProcessor } from './utils/dom-processor';

/**
 * HTMLをダウンロードまたはキャッシュから取得します。
 */
async function fetchHtml(): Promise<string> {
    if (fs.existsSync(CONFIG.CACHE_FILE)) {
        console.log(`キャッシュファイル ${CONFIG.CACHE_FILE} を使用します...`);
        return fs.readFileSync(CONFIG.CACHE_FILE, 'utf8');
    } else {
        console.log(`${CONFIG.TARGET_URL} からHTMLをダウンロード中...`);
        const response = await axios.get(CONFIG.TARGET_URL, {
            responseType: 'arraybuffer'
        });
        const html = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        fs.writeFileSync(CONFIG.CACHE_FILE, html);
        console.log(`HTMLを ${CONFIG.CACHE_FILE} に保存しました。`);
        return html;
    }
}

/**
 * メイン処理
 */
async function processHtml(): Promise<void> {
    try {
        const html = await fetchHtml();
        const turndownService = createTurndownService();

        // CheerioでHTMLをロード
        const $ = cheerio.load(html);

        // 出力ディレクトリの準備
        if (!fs.existsSync(CONFIG.OUTPUT_DIR)) {
            fs.mkdirSync(CONFIG.OUTPUT_DIR, { recursive: true });
        }

        // メインコンテンツの抽出
        const rootOl = $('body > ol');
        const chunks = rootOl.children('li');

        console.log(`処理対象の ${chunks.length} 個のチャンクが見つかりました。`);

        chunks.each((index, element) => {
            const chunkId = index + 1;
            const title = $(element).text().trim().replace(/\s+/g, '_');
            const safeTitle = title.replace(/[\\/:*?"<>|]/g, '-');
            const filename = `${chunkId}_${safeTitle}.md`;
            const outputPath = path.join(path.resolve(process.cwd(), CONFIG.OUTPUT_DIR), filename);

            // コンテンツの結合処理
            let combinedHtml = `<h1>${$(element).html() || ''}</h1>`;
            const next = $(element).next();
            if (next.is('ol')) {
                combinedHtml += next.html() || '';
            } else if (next.is('table')) {
                combinedHtml += $.html(next) || '';
            }

            // DOMプロセッサーの初期化
            const processor = new DomProcessor(combinedHtml);

            // 各種加工処理
            processor.removeImages();
            processor.processHeadings();
            processor.processJsonInCells();
            processor.processTableColspans();
            processor.unwrapLayoutTables(); // table.p1保持、その他unwrap
            processor.fixTableHeaders();
            processor.cleanSpanTags();

            // Markdownへの変換
            const markdown = turndownService.turndown(processor.getHtml());

            fs.writeFileSync(outputPath, markdown);
            console.log(`${outputPath} を保存しました`);
        });

        console.log('すべての処理が完了しました。');
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error(`${CONFIG.TARGET_URL} からのダウンロード中にエラーが発生しました: ${error.message}`);
        } else {
            console.error(`予期せぬエラーが発生しました:`, error);
        }
        process.exit(1);
    }
}

processHtml();
