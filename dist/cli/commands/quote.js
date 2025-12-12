"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuoteCommand = QuoteCommand;
const commander_1 = require("commander");
const client_1 = require("../../sdk/lib/client");
function QuoteCommand() {
    const cmd = new commander_1.Command('quote');
    cmd.description('Get stock quotes');
    cmd.argument('<codes...>', 'Stock codes (e.g. 3031 7203)');
    cmd.action(async (codes) => {
        const client = new client_1.Tachibana({});
        try {
            await client.connect();
            const results = [];
            for (const code of codes) {
                const quote = await client.getStockQuote(code);
                if (quote) {
                    results.push(quote);
                }
                else {
                    console.error(`Could not fetch quote for ${code}`);
                }
            }
            console.log(JSON.stringify(results, null, 2));
        }
        catch (e) {
            console.error('Error fetching quotes:', e);
            process.exit(1);
        }
    });
    // History sub-command
    cmd.command('history')
        .description('Get stock history')
        .argument('<code>', 'Stock code')
        .option('-d, --days <days>', 'Number of days', '30')
        .action(async (code, options) => {
        const client = new client_1.Tachibana({});
        try {
            await client.connect();
            const history = await client.getHistory(code, parseInt(options.days));
            console.log(JSON.stringify(history, null, 2));
        }
        catch (e) {
            console.error('Error fetching history:', e);
            process.exit(1);
        }
    });
    return cmd;
}
