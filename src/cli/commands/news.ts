
import { Command } from 'commander';
import { Tachibana } from '../../sdk/lib/client';

export function NewsCommand() {
    const cmd = new Command('news');
    cmd.description('Get news headlines');
    cmd.argument('<code>', 'Stock code');

    cmd.action(async (code) => {
        const client = new Tachibana({});
        try {
            await client.connect();
            const news = await client.getNews(code);
            console.log(JSON.stringify(news, null, 2));
        } catch (e) {
            console.error('Error fetching news:', e);
            process.exit(1);
        }
    });

    return cmd;
}
