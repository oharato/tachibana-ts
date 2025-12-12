import 'dotenv/config';
import { TachibanaClient } from './sdk/client';
import { CLMAuthLoginRequest, CLMMfdsGetMarketPrice, CLMMfdsGetMarketPriceHistory, CLMMfdsGetIssueDetail, CLMMfdsGetNewsHead } from './sdk/types';
import { loadSession, saveSession } from './session_manager';

async function main() {
    const userId = process.env.TACHIBANA_USER_ID;
    const password = process.env.TACHIBANA_PASSWORD;
    const ISSUE_CODE = '3031'; // Raccoon Holdings

    if (!userId || !password) {
        console.error('Please set TACHIBANA_USER_ID and TACHIBANA_PASSWORD in .env file');
        process.exit(1);
    }

    const client = new TachibanaClient();
    const session = loadSession();
    let loggedIn = false;

    if (session) {
        console.log('Restoring session...');
        client.setVirtualUrls(session.urls);
        // Important: Use sequence number slightly higher to be safe if saved state lagged
        const savedPNo = parseInt(session.p_no, 10);
        client.setPNo((isNaN(savedPNo) ? 0 : savedPNo) + 10);
        if (session.urls.request) {
            loggedIn = true;
            console.log(`Session restored (p_no=${session.p_no}).`);
        }
    }

    try {
        if (!loggedIn) {
            // 1. Login
            console.log('--- Logging in ---');
            const loginReq: CLMAuthLoginRequest = {
                sCLMID: 'CLMAuthLoginRequest',
                sUserId: userId,
                sPassword: password
            };
            const loginRes = await client.authLogin(loginReq);
            console.log('Login Response:', JSON.stringify(loginRes, null, 2)); // Debug log

            // Check success
            if (loginRes.sResultCode !== '0' || !loginRes.sUrlRequest) {
                // Even if result code is 0, if URL is missing, we are likely in 2FA wait or error.
                // Retry if code is '0' but url empty? No, usually means 2FA pending.
                // Actually 2FA pending returns specific code.

                // If p_no error (resultCode 6), we should reset p_no?
                // But login usually resets p_no context or starts new session?
                // Login itself needs correct p_no if re-using connection? 
                // Actually authLogin is usually the start.

                console.error(`Login failed/incomplete. Code=${loginRes.sResultCode}`);
                if (!loginRes.sUrlRequest) {
                    console.log('No Request URL found. Exiting.');
                    return;
                }
            }
            console.log('Login successful.');
            client.setVirtualUrls({
                request: loginRes.sUrlRequest,
                master: loginRes.sUrlMaster,
                price: loginRes.sUrlPrice,
                event: loginRes.sUrlEvent || loginRes.sUrlEventWebSocket
            });
        }

        // 2. Get Issue Details (Master Data)
        console.log('\n--- Fetching Issue Details (3031) ---');
        try {
            const issueReq = {
                sCLMID: 'CLMMfdsGetIssueDetail',
                sTargetIssueCode: ISSUE_CODE
            };
            console.log('Sending Issue Req:', issueReq);
            // @ts-ignore
            const issueRes = await client.mfdsGetIssueDetail(issueReq);
            console.log(JSON.stringify(issueRes, null, 2));
        } catch (e) {
            console.error('Error fetching issue details:', e);
        }

        // 3. Get Current Market Price
        console.log('\n--- Fetching Current Market Price (3031) ---');
        try {
            const priceReq = {
                sCLMID: 'CLMMfdsGetMarketPrice',
                sTargetIssueCode: ISSUE_CODE,
                sTargetColumn: 'pDPP,pPRP,pDOP,pDHP,pDLP,pDV' // Removed tDPP:T just to be safe, or check if valid. Example used it. Let's keep it simple first.
            };
            console.log('Sending Price Req:', priceReq);
            // @ts-ignore
            const priceRes = await client.mfdsGetMarketPrice(priceReq);
            console.log(JSON.stringify(priceRes, null, 2));
        } catch (e) {
            console.error('Error fetching market price:', e);
        }

        // 4. Get Historical Prices
        console.log('\n--- Fetching Market Price History (3031) ---');
        try {
            const historyReq = {
                sCLMID: 'CLMMfdsGetMarketPriceHistory',
                sIssueCode: ISSUE_CODE,
                sSizyouC: '00' // TSE
            };
            // @ts-ignore
            const historyRes = await client.mfdsGetMarketPriceHistory(historyReq);

            if (historyRes.aCLMMfdsGetMarketPriceHistory) {
                const history = historyRes.aCLMMfdsGetMarketPriceHistory;
                const limitedHistory = history.slice(-30);
                console.log(`Retrieved ${history.length} records. Showing last ${limitedHistory.length}:`);
                console.log(JSON.stringify(limitedHistory, null, 2));
            } else {
                console.log('No history data returned.');
                console.log(JSON.stringify(historyRes, null, 2));
            }
        } catch (e) {
            console.error('Error fetching history:', e);
        }

        // 5. Get News
        console.log('\n--- Fetching News (General/Related) ---');
        try {
            const newsReq = {
                sCLMID: 'CLMMfdsGetNewsHead',
                p_IS: ISSUE_CODE // Filter by issue code
            };

            // @ts-ignore
            const newsRes = await client.mfdsGetNewsHead(newsReq);
            const newsResAny = newsRes as any;
            if (newsResAny.aCLMMfdsNewsHead) { // Note: Response key is aCLMMfdsNewsHead, not TitleList
                const news = newsResAny.aCLMMfdsNewsHead.slice(0, 5);
                console.log(JSON.stringify(news, null, 2));
            } else {
                console.log('No news returned or structure different.');
                console.log(JSON.stringify(newsRes, null, 2));
            }
        } catch (e) {
            console.log('Skipping news info due to uncertainty in parameters.');
            console.error(e);
        }

    } catch (error) {
        console.error('Global Error:', error);
    } finally {
        // Always save session at the end with updated p_no
        const currentUrls = client.getVirtualUrls();
        if (currentUrls.request) {
            const finalPNo = client.getPNo();
            console.log(`Saving session (p_no=${finalPNo})...`);
            saveSession({
                urls: currentUrls,
                p_no: finalPNo.toString(),
                // last_login: new Date().toISOString() // interface doesn't have last_login anymore in updated session_manager
            });
        }
    }
}

main();
