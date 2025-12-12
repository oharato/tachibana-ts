import TurndownService from 'turndown';
// @ts-ignore
import { gfm } from 'turndown-plugin-gfm';

export function createTurndownService(): TurndownService {
    const turndownService = new TurndownService({
        headingStyle: 'atx',
        hr: '---',
        bulletListMarker: '-',
        codeBlockStyle: 'fenced',
        emDelimiter: '*',
        strongDelimiter: '**',
        linkStyle: 'inlined',
        blankReplacement: (content, node) => {
            // @ts-ignore - isBlock property exists in Turndown node context
            return node.isBlock ? '\n\n' : '';
        },
        preformattedCode: false,
    });

    turndownService.use(gfm);

    // Turndownの設定: 画像は無視
    turndownService.addRule('removeImages', {
        filter: 'img',
        replacement: () => ''
    });

    // テーブル内の <br> を改行コードではなく <br> タグ文字列として出力するルール
    turndownService.addRule('keepBrInTable', {
        filter: 'br',
        replacement: (content, node) => {
            // 親要素を辿って table 内かどうか判定
            let parent = node.parentNode;
            while (parent) {
                if (parent.nodeName === 'TABLE' || parent.nodeName === 'TH' || parent.nodeName === 'TD') {
                    return '<br>';
                }
                parent = parent.parentNode;
            }
            // テーブル外ならデフォルト挙動（gfmプラグインなどが処理するか、Markdownの改行）
            // Turndownのデフォルトのbr処理に近い挙動を返す
            return '  \n';
        }
    });

    return turndownService;
}
