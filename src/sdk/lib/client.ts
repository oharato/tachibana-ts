import { TachibanaClient as InternalClient } from '../internal/client';
import { CLMAuthLoginRequest } from '../internal/types';
import { SessionManager, TachibanaSessionData } from './session';
import { TachibanaMapper } from './mapper';
import { StockQuote, StockHistory, NewsHeadline, StockDetail } from './models';

export interface TachibanaConfig {
    userId?: string;
    password?: string;
    sessionFilePath?: string;
}

export class Tachibana {
    private internal: InternalClient;
    private sessionManager: SessionManager;
    private config: TachibanaConfig;

    constructor(config: TachibanaConfig = {}) {
        this.config = config;
        this.internal = new InternalClient();
        this.sessionManager = new SessionManager(config.sessionFilePath);
    }

    /**
     * Connect to the API.
     * Tries to restore session first, then login if needed.
     */
    public async connect(): Promise<void> {
        // 1. Try to load session
        const session = await this.sessionManager.load();
        if (session) {
            this.internal.setVirtualUrls({
                request: session.requestUrl,
                master: session.masterUrl,
                price: session.priceUrl,
                event: session.eventUrl
            });
            this.internal.setPNo(session.p_no + 10); // Increment slightly to be safe
            // Optional: verify session is still valid by making a cheap call?
            // For now, assume valid. If calls fail with auth error, we might need auto-relogin.
        }

        // 2. If no session or (todo) session invalid, try login
        if (!session) {
            if (this.config.userId && this.config.password) {
                await this.login(this.config.userId, this.config.password);
            } else {
                 throw new Error("No session found and no credentials provided.");
            }
        }
    }

    /**
     * Perform login with 2FA retry logic.
     */
    public async login(userId: string, pass: string, onRetry?: (attempt: number, max: number) => Promise<boolean>): Promise<void> {
        console.log('Logging in...');
        
        // Load previous session to check for updates
        const previousSession = await this.sessionManager.load();
        
        const req: CLMAuthLoginRequest = {
            sCLMID: 'CLMAuthLoginRequest',
            sUserId: userId,
            sPassword: pass
        };

        let attempts = 0;
        const maxAttempts = 18; 
        const intervalMs = 10000;

        while (true) {
            try {
                const res: any = await this.internal.authLogin(req);

                // Check for Account Lockout (Fatal)
                if (res.sWarningCode === '10033') {
                    throw new Error(`LOGIN FAILED (FATAL): ${res.sWarningText || 'Account is locked.'} Please contact the call center.`);
                }

                // Check for Unread Documents (Blocking API Access)
                if (res.sKinsyouhouMidokuFlg === '1') {
                    throw new Error("IMPORTANT: You have unread documents (金商法交付書面未読). Please login to the Tachibana Securities website (PC) and read them to enable API access.");
                }

                // Case A: Success
                if (res.sResultCode === '0' && res.sUrlRequest) {
                    console.log('Login successful.');
                    
                    // Check for Updates
                    this.checkUpdateInform(res, previousSession);

                    this.internal.setVirtualUrls({
                        request: res.sUrlRequest,
                        master: res.sUrlMaster,
                        price: res.sUrlPrice,
                        event: res.sUrlEvent || res.sUrlEventWebSocket
                    });
                    
                    // Save session with new update info
                    await this.saveSession(res);
                    return;
                }

                // Case B: 2FA Required or Pending
                console.log(`Login incomplete (Code=${res.sResultCode}). Waiting for 2FA/Approval...`);

            } catch (e: any) {
                 if (e.message && (e.message.includes('IMPORTANT:') || e.message.includes('FATAL'))) {
                    throw e;
                }
                console.error('Login error:', e);
            }

            attempts++;
            
            // Retry Strategy
            if (onRetry) {
                const shouldContinue = await onRetry(attempts, maxAttempts);
                if (!shouldContinue) {
                     throw new Error("Login cancelled or timed out.");
                }
            } else {
                if (attempts >= maxAttempts) {
                    throw new Error("Login failed or timed out waiting for 2FA.");
                }
                await new Promise(resolve => setTimeout(resolve, intervalMs));
            }
        }
    }

    private checkUpdateInform(res: any, prevSession: TachibanaSessionData | null) {
        const today = new Date().toISOString().slice(0, 10).replace(/-/g, ''); // YYYYMMDD
        
        // Standard Web Document Update
        const schedDoc = res.sUpdateInformWebDocument;
        const lastDoc = prevSession?.lastUpdateInformWebDocument || '';
        
        if (schedDoc && schedDoc >= today && schedDoc !== lastDoc) {
             console.warn(`\n[NOTICE] Document Update Scheduled: ${schedDoc}`);
             console.warn(`Please check the documents on the standard website by this date.\n`);
        }

        // API Spec Function Update
        const schedApi = res.sUpdateInformAPISpecFunction;
        const lastApi = prevSession?.lastUpdateInformAPISpecFunction || '';

        if (schedApi && schedApi >= today && schedApi !== lastApi) {
             console.warn(`\n[NOTICE] API/e-Branch Update Scheduled: ${schedApi}`);
             console.warn(`Please check the website for release notes/specification changes.\n`);
        }
    }

    public async logout(): Promise<void> {
        this.sessionManager.delete();
    }

    private async saveSession(loginRes?: any) {
        const urls = this.internal.getVirtualUrls();
        if (urls.request) {
            // Load current if exists to preserve fields if loginRes is null (though usually called after login or API call)
            // If calling from API methods (getIssueDetail etc), loginRes is undefined, so we preserve existing values.
            let currentData: TachibanaSessionData | null = null;
            if (!loginRes) {
                currentData = await this.sessionManager.load();
            }

            const data: TachibanaSessionData = {
                requestUrl: urls.request,
                masterUrl: urls.master,
                priceUrl: urls.price,
                eventUrl: urls.event,
                p_no: this.internal.getPNo(),
                lastLogin: new Date().toISOString(),
                lastUpdateInformWebDocument: loginRes?.sUpdateInformWebDocument ?? currentData?.lastUpdateInformWebDocument,
                lastUpdateInformAPISpecFunction: loginRes?.sUpdateInformAPISpecFunction ?? currentData?.lastUpdateInformAPISpecFunction,
            };
            await this.sessionManager.save(data);
        }
    }

    /**
     * Get Stock Details (Master Data)
     */
    public async getIssueDetail(code: string): Promise<StockDetail | null> {
        try {
            const res: any = await this.internal.mfdsGetIssueDetail({
                sCLMID: 'CLMMfdsGetIssueDetail',
                sTargetIssueCode: code,
                sJsonOfmt: '4'
            });
            await this.saveSession(); // Save p_no
            
            if (res.aCLMMfdsIssueDetail && Array.isArray(res.aCLMMfdsIssueDetail)) {
                return TachibanaMapper.mapIssueDetail(res.aCLMMfdsIssueDetail[0]);
            }
            return null;
        } catch (e) {
            console.error(`Failed to get issue detail for ${code}:`, e);
            throw e;
        }
    }

    /**
     * Get Current Market Price
     */
    public async getStockQuote(code: string): Promise<StockQuote | null> {
         try {
            const res: any = await this.internal.mfdsGetMarketPrice({
                sCLMID: 'CLMMfdsGetMarketPrice',
                sTargetIssueCode: code,
                sTargetColumn: 'pDPP,pPRP,pDOP,pDHP,pDLP,pDV,pDYD,pDYP',
                sJsonOfmt: '4'
            });
            await this.saveSession();

            if (res.aCLMMfdsMarketPrice && Array.isArray(res.aCLMMfdsMarketPrice)) {
                return TachibanaMapper.mapStockQuote(res.aCLMMfdsMarketPrice[0]);
            }
            return null;
        } catch (e) {
             console.error(`Failed to get quote for ${code}:`, e);
            throw e;
        }
    }

    /**
     * Get Market History
     */
    public async getHistory(code: string, days: number = 30): Promise<StockHistory[]> {
        try {
            const res: any = await this.internal.mfdsGetMarketPriceHistory({
                sCLMID: 'CLMMfdsGetMarketPriceHistory',
                sIssueCode: code,
                sSizyouC: '00', // Default market?
                sJsonOfmt: '4'
            });
            await this.saveSession();

            const list = res.aCLMMfdsMarketPriceHistory;
             if (list && Array.isArray(list)) {
                // Determine order
                const mapped = list.map((item: any) => TachibanaMapper.mapStockHistory(item));
                
                // Sort by date desc
                mapped.sort((a: StockHistory, b: StockHistory) => b.date.localeCompare(a.date));
                
                return mapped.slice(0, days);
             }
             return [];
        } catch (e) {
             console.error(`Failed to get history for ${code}:`, e);
             throw e;
        }
    }

    /**
     * Get News Headlines
     */
    public async getNews(code: string): Promise<NewsHeadline[]> {
        try {
             // Use sJsonOfmt 4 for consistnecy
            const res: any = await this.internal.mfdsGetNewsHead({
                sCLMID: 'CLMMfdsGetNewsHead',
                p_IS: code,
                p_REC_LIMT: '10',
                sJsonOfmt: '4'
            });
             await this.saveSession();

             const list = res.aCLMMfdsNewsHead;
             if (list && Array.isArray(list)) {
                 return list.map((item: any) => TachibanaMapper.mapNewsHeadline(item));
             }
             return [];
        } catch (e) {
            console.error(`Failed to get news for ${code}:`, e);
            throw e;
        }
    }
}
