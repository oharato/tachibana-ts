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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DomProcessor = void 0;
const cheerio = __importStar(require("cheerio"));
class DomProcessor {
    $chunk;
    constructor(html) {
        this.$chunk = cheerio.load(html, null, false);
    }
    getHtml() {
        return this.$chunk.html() || '';
    }
    removeImages() {
        this.$chunk('img').remove();
    }
    cleanSpanTags() {
        this.$chunk('span.cWARN').each((_, span) => {
            // cWARNクラスは重要なので残すが、タグ自体はMarkdownに影響しない
            // 注意書きとしての強調
        });
    }
    processHeadings() {
        this.$chunk('li.t2').each((_, el) => {
            const $el = this.$chunk(el);
            $el.replaceWith(`<h2>${$el.html()}</h2>`);
        });
        this.$chunk('li.t3').each((_, el) => {
            const $el = this.$chunk(el);
            $el.replaceWith(`<h3>${$el.html()}</h3>`);
        });
    }
    processJsonInCells() {
        this.$chunk('td').each((_, el) => {
            const $td = this.$chunk(el);
            let htmlContent = $td.html() || '';
            const tableIdx = htmlContent.indexOf('<table');
            let preTableContent = tableIdx > -1 ? htmlContent.substring(0, tableIdx) : htmlContent;
            const postTableContent = tableIdx > -1 ? htmlContent.substring(tableIdx) : '';
            if (preTableContent.trim().startsWith('{')) {
                const lastBrace = preTableContent.lastIndexOf('}');
                if (lastBrace > -1) {
                    const jsonPart = preTableContent.substring(0, lastBrace + 1);
                    const suffix = preTableContent.substring(lastBrace + 1);
                    let codeText = jsonPart
                        .replace(/<br\s*\/?>/gi, '\n')
                        .replace(/&nbsp;/g, ' ');
                    codeText = cheerio.load(codeText, null, false).text();
                    $td.html(`<pre><code>${codeText}</code></pre>${suffix}${postTableContent}`);
                }
            }
        });
    }
    processTableColspans() {
        this.$chunk('table.p1').each((_, el) => {
            const $table = this.$chunk(el);
            let afterHtml = '';
            let hasMoved = false;
            const $rows = $table.find('tr');
            $rows.each((i, row) => {
                const $row = this.$chunk(row);
                const $cols = $row.find('td, th');
                let hasColspan = false;
                $cols.each((_, col) => {
                    if (this.$chunk(col).attr('colspan')) {
                        hasColspan = true;
                    }
                });
                if (hasColspan) {
                    $cols.each((_, col) => {
                        afterHtml += this.$chunk(col).html() + '<br>';
                    });
                    $row.remove();
                    hasMoved = true;
                }
            });
            if (hasMoved) {
                $table.after(`<div>${afterHtml}</div>`);
            }
        });
    }
    unwrapLayoutTables() {
        // 戦略: 保持したいテーブル (table.p1) を一時的なプレースホルダーに置換して退避する。
        const keptTables = new Map();
        let placeholderCount = 0;
        this.$chunk('table.p1').each((_, el) => {
            const id = `placeholder-${placeholderCount++}`;
            keptTables.set(id, this.$chunk.html(el) || '');
            this.$chunk(el).replaceWith(`<div id="${id}" class="table-placeholder"></div>`);
        });
        // テーブル解除ロジック
        const unwrap = () => {
            let processed = false;
            // 1. td, th の改行追加と unwrap
            const cells = this.$chunk('td, th');
            if (cells.length > 0) {
                cells.append('<br>');
                cells.each((_, el) => {
                    const $el = this.$chunk(el);
                    $el.replaceWith($el.contents());
                });
                processed = true;
            }
            // 2. tr の改行追加と unwrap
            const rows = this.$chunk('tr');
            if (rows.length > 0) {
                rows.append('<br>');
                rows.each((_, el) => {
                    const $el = this.$chunk(el);
                    $el.replaceWith($el.contents());
                });
                processed = true;
            }
            // 3. table などのコンテナ解除
            const containers = this.$chunk('table, tbody, thead, tfoot');
            if (containers.length > 0) {
                containers.each((_, el) => {
                    const $el = this.$chunk(el);
                    $el.replaceWith($el.contents());
                });
                processed = true;
            }
            return processed;
        };
        // 複数回実行して、ネストが綺麗になくなるまでやる
        let retry = 10;
        while (unwrap() && retry > 0) {
            retry--;
        }
        // 退避していたテーブルを復元する
        keptTables.forEach((html, id) => {
            this.$chunk(`#${id}`).replaceWith(html);
        });
    }
    fixTableHeaders() {
        this.$chunk('table').each((_, table) => {
            const $table = this.$chunk(table);
            $table.removeAttr('class');
            // theadがなければ作成
            if ($table.find('thead').length === 0) {
                // 最初の行のカラム数を数える
                const firstRow = $table.find('tr').first();
                const cols = firstRow.find('td, th').length;
                if (cols > 0) {
                    let headerHtml = '<thead><tr>';
                    for (let i = 0; i < cols; i++) {
                        headerHtml += '<th></th>'; // 空のヘッダー
                    }
                    headerHtml += '</tr></thead>';
                    $table.prepend(headerHtml);
                }
            }
        });
    }
}
exports.DomProcessor = DomProcessor;
