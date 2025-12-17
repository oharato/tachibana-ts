import 'dotenv/config';
import { TachibanaClient, SessionExpiredError } from './sdk/internal/client';
import { CLMAuthLoginRequest, CLMMfdsGetMarketPrice, CLMMfdsGetMarketPriceHistory, CLMMfdsGetIssueDetail, CLMMfdsGetNewsHead } from './sdk/internal/types';
import { loadSession, saveSession } from './session_manager';
import fs from 'fs';
import path from 'path';

// Helper to save JSON
function saveOutput(filename: string, data: any) {
    const OUT_DIR = path.resolve(process.cwd(), 'out');
    if (!fs.existsSync(OUT_DIR)) {
        fs.mkdirSync(OUT_DIR, { recursive: true });
    }
    const filePath = path.join(OUT_DIR, filename);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    console.log(`Saved ${filename}`);
    console.log(`Saved ${filename}`);
}

async function refreshSession(client: TachibanaClient, userId: string, password: string): Promise<boolean> {
    console.log('--- Session Expired. Re-logging in ---');
    try {
        await client.waitPhoneAuthConfirmation();

        const loginReq: CLMAuthLoginRequest = {
            sCLMID: 'CLMAuthLoginRequest',
            sUserId: userId,
            sPassword: password
        };
        const loginRes = await client.authLogin(loginReq);

        if (loginRes.sResultCode === '0' && loginRes.sUrlRequest) {
            console.log('Re-login successful.');
            client.setVirtualUrls({
                request: loginRes.sUrlRequest,
                master: loginRes.sUrlMaster,
                price: loginRes.sUrlPrice,
                event: loginRes.sUrlEvent || loginRes.sUrlEventWebSocket
            });
            // Update session file
            const currentUrls = client.getVirtualUrls();
            const finalPNo = client.getPNo();
            saveSession({
                urls: currentUrls,
                p_no: finalPNo.toString(),
            });
            return true;
        } else {
            console.error(`Re-login failed. Code=${loginRes.sResultCode}`);
            return false;
        }
    } catch (e) {
        console.error('Re-login error:', e);
        return false;
    }
}

async function executeWithRetry<T>(
    operationName: string,
    operation: () => Promise<T>,
    client: TachibanaClient,
    userId: string,
    password: string
): Promise<T | null> {
    try {
        return await operation();
    } catch (e) {
        if (e instanceof SessionExpiredError) {
            console.log(`${operationName}: Session expired. Attempting refresh...`);
            const refreshed = await refreshSession(client, userId, password);
            if (refreshed) {
                console.log(`${operationName}: Retrying after refresh...`);
                try {
                    return await operation();
                } catch (retryError) {
                    console.error(`${operationName}: Retry failed after refresh:`, retryError);
                    return null;
                }
            } else {
                console.error(`${operationName}: Session refresh failed.`);
                return null;
            }
        } else {
            console.error(`${operationName}: Error:`, e);
            return null;
        }
    }
}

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
            // 1. Initial Login
            console.log('--- Logging in ---');
            
            // Wait for phone auth confirmation on initial login too, if requested
            await client.waitPhoneAuthConfirmation();

            const loginReq: CLMAuthLoginRequest = {
                sCLMID: 'CLMAuthLoginRequest',
                sUserId: userId,
                sPassword: password
            };
            const loginRes = await client.authLogin(loginReq);
            console.log('Login Response:', JSON.stringify(loginRes, null, 2)); // Debug log

            // Check success
            if (loginRes.sResultCode !== '0' || !loginRes.sUrlRequest) {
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
            const issueRes = await executeWithRetry(
                'Get Issue Detail',
                () => client.mfdsGetIssueDetail(issueReq),
                client,
                userId,
                password
            );
            if (!issueRes) return;
            saveOutput(`issue_${ISSUE_CODE}_raw.json`, issueRes);

            let mappedIssue = null;
            const targetList = (issueRes as any)['aCLMMfdsIssueDetail'];
            if (targetList) {
                // Mapping based on keys from sJsonOfmt: '4'
                const MAPPING: {[key: string]: string} = {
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
                
                mappedIssue = targetList.map((item: any) => {
                    const newItem: any = {};
                    for (const [k, v] of Object.entries(item)) {
                        const newKey = MAPPING[k] || k;
                        newItem[newKey] = v;
                    }
                    return newItem;
                });
            }

            // console.log(JSON.stringify(mappedIssue, null, 2));
            saveOutput(`issue_${ISSUE_CODE}.json`, mappedIssue);
        } catch (e) {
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
            const priceRes = await executeWithRetry(
                'Get Market Price',
                () => client.mfdsGetMarketPrice(priceReq),
                client,
                userId,
                password
            );
            if (!priceRes) return;
            saveOutput(`price_${ISSUE_CODE}_raw.json`, priceRes);

            const priceData = (priceRes as any)['aCLMMfdsMarketPrice'];
            if (Array.isArray(priceData)) {
                const mappedPrice = priceData.map((item: any) => ({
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
        } catch (e) {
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
            const historyRes = await executeWithRetry(
                'Get Market Price History',
                () => client.mfdsGetMarketPriceHistory(historyReq),
                client,
                userId,
                password
            );
            if (!historyRes) return;
            saveOutput(`history_${ISSUE_CODE}_raw.json`, historyRes);

            const historyList = (historyRes as any)['aCLMMfdsMarketPriceHistory'];
            if (Array.isArray(historyList)) {
                const firstDate = historyList[0]['sDate'];
                const lastDate = historyList[historyList.length - 1]['sDate'];
                console.log(`History range: ${firstDate} -> ${lastDate} (Count: ${historyList.length})`);
                const isAscending = parseInt(firstDate) < parseInt(lastDate);
                
                let targetHistory = [];
                if (isAscending) {
                    targetHistory = historyList.slice(-30).reverse();
                } else {
                    targetHistory = historyList.slice(0, 30);
                }

                const mappedHistory = targetHistory.map((item: any) => ({
                    date: item['sDate'],
                    open: item['pDOP'],
                    high: item['pDHP'],
                    low: item['pDLP'],
                    close: item['pDPP'],
                    volume: item['pDV']
                }));
                saveOutput(`history_${ISSUE_CODE}.json`, mappedHistory);
            }
        } catch (e) {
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
            const newsRes = await executeWithRetry(
                'Get News Head',
                () => client.mfdsGetNewsHead(newsReq),
                client,
                userId,
                password
            );
            if (!newsRes) return;
            saveOutput(`news_${ISSUE_CODE}_raw.json`, newsRes);

            let targetArray = (newsRes as any)['aCLMMfdsNewsHead'];

            if (targetArray && Array.isArray(targetArray)) {
                const mappedNews = targetArray.map((item: any) => {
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
                                } else {
                                    rawBytes.push(urlEncodedStr.charCodeAt(i));
                                }
                            }
                            const finalBuf = Buffer.from(rawBytes);

                            // 3. Decode Shift_JIS
                            // @ts-ignore
                            title = require('iconv-lite').decode(finalBuf, 'Shift_JIS');
                        } catch (e) {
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

        } catch (e) {
            console.error('Error fetching news:', e);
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
