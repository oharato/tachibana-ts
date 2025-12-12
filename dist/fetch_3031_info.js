"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const client_1 = require("./sdk/internal/client");
const session_manager_1 = require("./session_manager");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
// Helper to save JSON
function saveOutput(filename, data) {
    const OUT_DIR = path_1.default.resolve(process.cwd(), 'out');
    if (!fs_1.default.existsSync(OUT_DIR)) {
        fs_1.default.mkdirSync(OUT_DIR, { recursive: true });
    }
    const filePath = path_1.default.join(OUT_DIR, filename);
    fs_1.default.writeFileSync(filePath, JSON.stringify(data, null, 2));
    console.log(`Saved ${filename}`);
}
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
            const loginReq = {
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
                sTargetIssueCode: ISSUE_CODE,
                sJsonOfmt: '4'
            };
            console.log('Sending Issue Req:', issueReq);
            // @ts-ignore
            const issueRes = await client.mfdsGetIssueDetail(issueReq);
            saveOutput(`issue_${ISSUE_CODE}_raw.json`, issueRes);
            let mappedIssue = null;
            const targetList = issueRes['aCLMMfdsIssueDetail'];
            if (targetList) {
                // Mapping based on keys from sJsonOfmt: '4'
                const MAPPING = {
                    'pBPSB': 'BPS_Actual',
                    'pCLOE': 'ExRightDate_Final',
                    'pEPSF': 'EPS_Forecast',
                    'pEXRD': 'ExRightDate_Other',
                    'pIDVE': 'ExRightDate_Intermediate',
                    'pROEL': 'ROE_Forecast',
                    'pRPER': 'PER_Forecast',
                    'pSPBR': 'PBR_Actual',
                    'pSPRO': 'Yield_Earnings_Forecast',
                    'pSYIE': 'Yield_Dividend_Forecast',
                    'pYHPD': 'YearHighDate',
                    'pYHPR': 'YearHighPrice',
                    'pYLPD': 'YearLowDate',
                    'pYLPR': 'YearLowPrice',
                    'sIssueCode': 'Code'
                };
                mappedIssue = targetList.map((item) => {
                    const newItem = {};
                    for (const [k, v] of Object.entries(item)) {
                        const newKey = MAPPING[k] || k;
                        newItem[newKey] = v;
                    }
                    return newItem;
                });
            }
            // console.log(JSON.stringify(mappedIssue, null, 2));
            saveOutput(`issue_${ISSUE_CODE}.json`, mappedIssue);
        }
        catch (e) {
            console.error('Error fetching issue details:', e);
        }
        // 3. Get Current Market Price
        console.log('\n--- Fetching Current Market Price (3031) ---');
        try {
            const priceReq = {
                sCLMID: 'CLMMfdsGetMarketPrice',
                sTargetIssueCode: ISSUE_CODE,
                sTargetColumn: 'pDPP,pPRP,pDOP,pDHP,pDLP,pDV',
                sJsonOfmt: '4'
            };
            // @ts-ignore
            const priceRes = await client.mfdsGetMarketPrice(priceReq);
            saveOutput(`price_${ISSUE_CODE}_raw.json`, priceRes);
            const priceData = priceRes['aCLMMfdsMarketPrice'];
            if (Array.isArray(priceData)) {
                const mappedPrice = priceData.map((item) => ({
                    code: item['sIssueCode'],
                    open: item['pDOP'],
                    high: item['pDHP'],
                    low: item['pDLP'],
                    current: item['pDPP'],
                    volume: item['pDV']
                }));
                console.log(JSON.stringify(mappedPrice, null, 2));
                saveOutput(`price_${ISSUE_CODE}.json`, mappedPrice);
            }
        }
        catch (e) {
            console.error('Error fetching market price:', e);
        }
        // 4. Get Historical Prices
        console.log('\n--- Fetching Market Price History (3031) ---');
        try {
            const historyReq = {
                sCLMID: 'CLMMfdsGetMarketPriceHistory',
                sIssueCode: ISSUE_CODE,
                sSizyouC: '00',
                sJsonOfmt: '4'
            };
            // @ts-ignore
            const historyRes = await client.mfdsGetMarketPriceHistory(historyReq);
            saveOutput(`history_${ISSUE_CODE}_raw.json`, historyRes);
            const historyList = historyRes['aCLMMfdsMarketPriceHistory'];
            if (Array.isArray(historyList)) {
                const firstDate = historyList[0]['sDate'];
                const lastDate = historyList[historyList.length - 1]['sDate'];
                console.log(`History range: ${firstDate} -> ${lastDate} (Count: ${historyList.length})`);
                const isAscending = parseInt(firstDate) < parseInt(lastDate);
                let targetHistory = [];
                if (isAscending) {
                    targetHistory = historyList.slice(-30).reverse();
                }
                else {
                    targetHistory = historyList.slice(0, 30);
                }
                const mappedHistory = targetHistory.map((item) => ({
                    date: item['sDate'],
                    open: item['pDOP'],
                    high: item['pDHP'],
                    low: item['pDLP'],
                    close: item['pDPP'],
                    volume: item['pDV']
                }));
                saveOutput(`history_${ISSUE_CODE}.json`, mappedHistory);
            }
        }
        catch (e) {
            console.error('Error fetching history:', e);
        }
        // 5. Get News
        console.log('\n--- Fetching News (General/Related) ---');
        try {
            const newsReq = {
                sCLMID: 'CLMMfdsGetNewsHead',
                p_IS: ISSUE_CODE,
                p_REC_LIMT: '10',
                sJsonOfmt: '4'
            };
            // @ts-ignore
            const newsRes = await client.mfdsGetNewsHead(newsReq);
            saveOutput(`news_${ISSUE_CODE}_raw.json`, newsRes);
            let targetArray = newsRes['aCLMMfdsNewsHead'];
            if (targetArray && Array.isArray(targetArray)) {
                const mappedNews = targetArray.map((item) => {
                    let title = item['p_HDL'] || '';
                    if (title) {
                        try {
                            // 1. Base64 Decode
                            let buf = Buffer.from(title, 'base64');
                            let urlEncodedStr = buf.toString('ascii');
                            // 2. Decode URL-encoded bytes to Buffer (Binary) manually to handle Shift_JIS
                            // replace %XX with byte
                            const rawBytes = [];
                            for (let i = 0; i < urlEncodedStr.length; i++) {
                                if (urlEncodedStr[i] === '%' && i + 2 < urlEncodedStr.length) {
                                    const code = urlEncodedStr.slice(i + 1, i + 3);
                                    rawBytes.push(parseInt(code, 16));
                                    i += 2;
                                }
                                else {
                                    rawBytes.push(urlEncodedStr.charCodeAt(i));
                                }
                            }
                            const finalBuf = Buffer.from(rawBytes);
                            // 3. Decode Shift_JIS
                            // @ts-ignore
                            title = require('iconv-lite').decode(finalBuf, 'Shift_JIS');
                        }
                        catch (e) {
                            title = `(Decode Failed: ${title}) ${e}`;
                        }
                    }
                    return {
                        id: item['p_ID'],
                        date: item['p_DT'],
                        time: item['p_TM'],
                        title: title
                    };
                });
                saveOutput(`news_${ISSUE_CODE}.json`, mappedNews);
            }
        }
        catch (e) {
            console.error('Error fetching news:', e);
        }
    }
    catch (error) {
        console.error('Global Error:', error);
    }
    finally {
        // Always save session at the end with updated p_no
        const currentUrls = client.getVirtualUrls();
        if (currentUrls.request) {
            const finalPNo = client.getPNo();
            console.log(`Saving session (p_no=${finalPNo})...`);
            (0, session_manager_1.saveSession)({
                urls: currentUrls,
                p_no: finalPNo.toString(),
                // last_login: new Date().toISOString() // interface doesn't have last_login anymore in updated session_manager
            });
        }
    }
}
main();
