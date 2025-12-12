"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const axios_1 = __importDefault(require("axios"));
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const cheerio = __importStar(require("cheerio"));
const iconv = __importStar(require("iconv-lite"));
const config_1 = require("./config");
const turndown_service_1 = require("./utils/turndown-service");
const dom_processor_1 = require("./utils/dom-processor");
/**
 * HTMLをダウンロードまたはキャッシュから取得します。
 */
async function fetchHtml() {
    if (fs.existsSync(config_1.CONFIG.CACHE_FILE)) {
        console.log(`キャッシュファイル ${config_1.CONFIG.CACHE_FILE} を使用します...`);
        return fs.readFileSync(config_1.CONFIG.CACHE_FILE, 'utf8');
    }
    else {
        console.log(`${config_1.CONFIG.TARGET_URL} からHTMLをダウンロード中...`);
        const response = await axios_1.default.get(config_1.CONFIG.TARGET_URL, {
            responseType: 'arraybuffer'
        });
        const html = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        fs.writeFileSync(config_1.CONFIG.CACHE_FILE, html);
        console.log(`HTMLを ${config_1.CONFIG.CACHE_FILE} に保存しました。`);
        return html;
    }
}
/**
 * メイン処理
 */
async function processHtml() {
    try {
        const html = await fetchHtml();
        const turndownService = (0, turndown_service_1.createTurndownService)();
        // CheerioでHTMLをロード
        const $ = cheerio.load(html);
        // 出力ディレクトリの準備
        if (!fs.existsSync(config_1.CONFIG.OUTPUT_DIR)) {
            fs.mkdirSync(config_1.CONFIG.OUTPUT_DIR, { recursive: true });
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
            const outputPath = path.join(path.resolve(process.cwd(), config_1.CONFIG.OUTPUT_DIR), filename);
            // コンテンツの結合処理
            let combinedHtml = `<h1>${$(element).html() || ''}</h1>`;
            const next = $(element).next();
            if (next.is('ol')) {
                combinedHtml += next.html() || '';
            }
            else if (next.is('table')) {
                combinedHtml += $.html(next) || '';
            }
            // DOMプロセッサーの初期化
            const processor = new dom_processor_1.DomProcessor(combinedHtml);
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
    }
    catch (error) {
        if (axios_1.default.isAxiosError(error)) {
            console.error(`${config_1.CONFIG.TARGET_URL} からのダウンロード中にエラーが発生しました: ${error.message}`);
        }
        else {
            console.error(`予期せぬエラーが発生しました:`, error);
        }
        process.exit(1);
    }
}
processHtml();
