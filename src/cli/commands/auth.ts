
import { Command } from 'commander';
import { Tachibana } from '../../sdk/lib/client';

export function AuthCommand() {
    const cmd = new Command('auth');
    cmd.description('Manage authentication');

    cmd.command('login')
        .description('Login to Tachibana Securities')
        .option('-u, --user <userId>', 'User ID')
        .option('-p, --password <password>', 'Password')
        .action(async (options) => {
            require('dotenv').config();
            const userId = options.user || process.env.TACHIBANA_USER_ID;
            const password = options.password || process.env.TACHIBANA_PASSWORD;

            if (!userId || !password) {
                console.error('User ID and Password are required (via flags or env vars).');
                process.exit(1);
            }

            const client = new Tachibana({ userId, password });
            
            // Interaction Handler for retries
            const onRetry = async (attempt: number): Promise<boolean> => {
                const readline = require('readline').createInterface({
                    input: process.stdin,
                    output: process.stdout
                });

                return new Promise(resolve => {
                    readline.question(`\n[Attempt ${attempt}] Waiting for approval. Retry? (Y/n) > `, (answer: string) => {
                        readline.close();
                        const a = answer.trim().toLowerCase();
                        if (a === '' || a === 'y' || a === 'yes') {
                            resolve(true); // Retry
                        } else {
                            resolve(false); // Cancel
                        }
                    });
                });
            };

            try {
                await client.login(userId, password, onRetry);
                console.log('Login successful and session saved.');
            } catch (e) {
                console.error('Login failed:', e);
                process.exit(1);
            }
        });

    cmd.command('logout')
        .description('Clear session')
        .action(async () => {
             const client = new Tachibana({});
             await client.logout();
             console.log('Logged out.');
        });

    return cmd;
}
