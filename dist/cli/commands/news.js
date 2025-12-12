"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewsCommand = NewsCommand;
const commander_1 = require("commander");
const client_1 = require("../../sdk/lib/client");
function NewsCommand() {
    const cmd = new commander_1.Command('news');
    cmd.description('Get news headlines');
    cmd.argument('<code>', 'Stock code');
    cmd.action(async (code) => {
        const client = new client_1.Tachibana({});
        try {
            await client.connect();
            const news = await client.getNews(code);
            console.log(JSON.stringify(news, null, 2));
        }
        catch (e) {
            console.error('Error fetching news:', e);
            process.exit(1);
        }
    });
    return cmd;
}
