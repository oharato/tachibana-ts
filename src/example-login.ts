import 'dotenv/config';
import { TachibanaClient } from './sdk/internal/client';
import { CLMAuthLoginRequest } from './sdk/internal/types';

async function main() {
    const userId = process.env.TACHIBANA_USER_ID;
    const password = process.env.TACHIBANA_PASSWORD;
    const secondPassword = process.env.TACHIBANA_SECOND_PASSWORD;

    if (!userId || !password) {
        console.error('Please set TACHIBANA_USER_ID and TACHIBANA_PASSWORD in .env file');
        process.exit(1);
    }

    console.log('Initializing Tachibana Client...');
    const client = new TachibanaClient();

    try {
        console.log('Attempting to login...');
        const loginReq: CLMAuthLoginRequest = {
            sCLMID: 'CLMAuthLoginRequest',
            sUserId: userId,
            sPassword: password
        };

        const response = await client.authLogin(loginReq);
        console.log('Login Response:', JSON.stringify(response, null, 2));

        if (response.sResultCode === '0' && response.sUrlRequest) {
            console.log('Login Successful!');
            const urls = {
                request: response.sUrlRequest,
                master: response.sUrlMaster,
                price: response.sUrlPrice,
                event: response.sUrlEvent || response.sUrlEventWebSocket
            };

            console.log('Setting Virtual URLs:', urls);
            client.setVirtualUrls(urls);
        } else {
            // raw is not defined here anymore, safely fallback
            const raw = response as any;
            console.error('Login Failed:', response.sResultText || raw['689'] || `Code: ${raw['688']} / ${response.sResultCode}`);
        }

    } catch (error) {
        console.error('An error occurred:', error);
    }
}

main();
