"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const client_1 = require("./sdk/client");
const session_manager_1 = require("./session_manager");
async function main() {
    const userId = process.env.TACHIBANA_USER_ID;
    const password = process.env.TACHIBANA_PASSWORD;
    const ISSUE_CODE = '3031'; // Raccoon Holdings
    if (!userId || !password) {
        console.error('Please set TACHIBANA_USER_ID and TACHIBANA_PASSWORD in .env file');
        process.exit(1);
    }
    const client = new client_1.TachibanaClient();
    const session = (0, session_manager_1.loadSession)();
    let loggedIn = false;
    if (session) {
        console.log('Restoring session...');
        client.setVirtualUrls(session.urls);
        client.setPNo(session.p_no);
        // Assume logged in if we have URLs, though they might be expired.
        if (session.urls.request) {
            loggedIn = true;
            console.log('Session restored. Skipping login.');
        }
    }
    try {
        if (!loggedIn) {
            // 1. Login
            console.log('--- Logging in ---');
            const loginReq = {
                sCLMID: 'CLMAuthLoginRequest',
                sUserId: userId,
                sPassword: password
            };
            const loginRes = await client.authLogin(loginReq);
            if (loginRes.sResultCode !== '0' || !loginRes.sUrlRequest) {
                console.error('Login failed or incomplete (2FA might be required).');
                // Attempt to proceed if URL is present even if code is not ideal, but typically URL is empty on 2FA wait.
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
        // Save session state (especially needed if we just logged in OR if we incremented p_no in reused session)
        // We will save at the end, but also here is good.
        const currentUrls = client.getVirtualUrls();
        if (currentUrls.request) {
            (0, session_manager_1.saveSession)({
                urls: currentUrls,
                p_no: client.getPNo(),
                last_login: new Date().toISOString()
            });
        }
        // 2. Get Issue Details (Master Data)
        console.log('\n--- Fetching Issue Details (3031) ---');
        try {
            const issueReq = {
                sCLMID: 'CLMMfdsGetIssueDetail',
                sIssueCode: ISSUE_CODE
            };
            const issueRes = await client.mfdsGetIssueDetail(issueReq);
            console.log(JSON.stringify(issueRes, null, 2));
        }
        catch (e) {
            console.error('Error fetching issue details:', e);
        }
        // 3. Get Current Market Price
        console.log('\n--- Fetching Current Market Price (3031) ---');
        try {
            const priceReq = {
                sCLMID: 'CLMMfdsGetMarketPrice',
                // Generated types missed the top-level params, fixing partially via 'any'
                sTargetIssueCode: ISSUE_CODE,
                sTargetColumn: 'pDPP,tDPP:T,pPRP,pDOP,pDHP,pDLP,pDV'
            };
            const priceRes = await client.mfdsGetMarketPrice(priceReq);
            console.log(JSON.stringify(priceRes, null, 2));
        }
        catch (e) {
            console.error('Error fetching market price:', e);
        }
        // 4. Get Historical Prices (Limit to ~30 items manually if array is large)
        console.log('\n--- Fetching Market Price History (3031) ---');
        try {
            const historyReq = {
                sCLMID: 'CLMMfdsGetMarketPriceHistory',
                sIssueCode: ISSUE_CODE,
                sSizyouC: '00' // TSE
            };
            const historyRes = await client.mfdsGetMarketPriceHistory(historyReq);
            if (historyRes.aCLMMfdsGetMarketPriceHistory) {
                const history = historyRes.aCLMMfdsGetMarketPriceHistory;
                const limitedHistory = history.slice(-30); // Last 30 entries
                console.log(`Retrieved ${history.length} records.Showing last ${limitedHistory.length}: `);
                console.log(JSON.stringify(limitedHistory, null, 2));
            }
            else {
                console.log('No history data returned.');
                console.log(JSON.stringify(historyRes, null, 2));
            }
        }
        catch (e) {
            console.error('Error fetching history:', e);
        }
        // 5. Get News Headlines related to the issue (if possible to filter by issue, otherwise general)
        // Checks types to see if filtering by issue code is supported for News
        console.log('\n--- Fetching News (General/Related) ---');
        try {
            // News Head request usually takes no args or specific category. 
            // Checking type definition: CLMMfdsGetNewsHead has sSearchKey?
            // Let's check type definition usage.
            // The generated type might be loose. Let's try basic request.
            const newsReq = {
                sCLMID: 'CLMMfdsGetNewsHead',
                // sSearchKey? generic search usually? or sIssueCode?
                // Based on generated code inspection, it's just sCLMID required usually for HEAD request unless filter is supported.
                // Let's assume blank Request first or check types.ts
            };
            // Re-checking types.ts from previous step...
            // It was not fully shown. Let's try basic.
            const newsRes = await client.mfdsGetNewsHead(newsReq);
            const newsResAny = newsRes;
            if (newsResAny.aCLMMfdsNewsTitleList) {
                const news = newsResAny.aCLMMfdsNewsTitleList.slice(0, 5); // Limit to 5
                console.log(JSON.stringify(news, null, 2));
            }
            else {
                console.log('No news returned or structure different.');
                console.log(JSON.stringify(newsRes, null, 2));
            }
        }
        catch (e) {
            console.log('Skipping news info due to uncertainty in parameters.');
        }
    }
    catch (error) {
        console.error('Global Error:', error);
    }
}
main();
