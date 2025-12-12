import * as cheerio from 'cheerio';

export class DomProcessor {
    private $chunk: cheerio.CheerioAPI;

    constructor(html: string) {
        this.$chunk = cheerio.load(html, null, false);
    }

    public getHtml(): string {
        return this.$chunk.html() || '';
    }

    public removeImages(): void {
        this.$chunk('img').remove();
    }

    public cleanSpanTags(): void {
        this.$chunk('span.cWARN').each((_, span) => {
            // cWARNクラスは重要なので残すが、タグ自体はMarkdownに影響しない
            // 注意書きとしての強調
        });
    }

    public processHeadings(): void {
        this.$chunk('li.t2').each((_, el) => {
            const $el = this.$chunk(el);
            $el.replaceWith(`<h2>${$el.html()}</h2>`);
        });
        this.$chunk('li.t3').each((_, el) => {
            const $el = this.$chunk(el);
            $el.replaceWith(`<h3>${$el.html()}</h3>`);
        });
    }

    public processJsonInCells(): void {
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

    public processTableColspans(): void {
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

    public unwrapLayoutTables(): void {
        // 戦略: 保持したいテーブル (table.p1) を一時的なプレースホルダーに置換して退避する。
        const keptTables = new Map<string, string>();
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

    public fixTableHeaders(): void {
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
