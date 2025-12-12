"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tachibana = void 0;
const client_1 = require("../internal/client");
const session_1 = require("./session");
const mapper_1 = require("./mapper");
class Tachibana {
    internal;
    sessionManager;
    config;
    constructor(config = {}) {
        this.config = config;
        this.internal = new client_1.TachibanaClient();
        this.sessionManager = new session_1.SessionManager(config.sessionFilePath);
    }
    /**
     * Connect to the API.
     * Tries to restore session first, then login if needed.
     */
    async connect() {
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
            }
            else {
                throw new Error("No session found and no credentials provided.");
            }
        }
    }
    /**
     * Perform login with 2FA retry logic.
     */
    async login(userId, pass, onRetry) {
        console.log('Logging in...');
        // Load previous session to check for updates
        const previousSession = await this.sessionManager.load();
        const req = {
            sCLMID: 'CLMAuthLoginRequest',
            sUserId: userId,
            sPassword: pass
        };
        let attempts = 0;
        const maxAttempts = 18;
        const intervalMs = 10000;
        while (true) {
            try {
                const res = await this.internal.authLogin(req);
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
            }
            catch (e) {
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
            }
            else {
                if (attempts >= maxAttempts) {
                    throw new Error("Login failed or timed out waiting for 2FA.");
                }
                await new Promise(resolve => setTimeout(resolve, intervalMs));
            }
        }
    }
    checkUpdateInform(res, prevSession) {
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
    async logout() {
        this.sessionManager.delete();
    }
    async saveSession(loginRes) {
        const urls = this.internal.getVirtualUrls();
        if (urls.request) {
            // Load current if exists to preserve fields if loginRes is null (though usually called after login or API call)
            // If calling from API methods (getIssueDetail etc), loginRes is undefined, so we preserve existing values.
            let currentData = null;
            if (!loginRes) {
                currentData = await this.sessionManager.load();
            }
            const data = {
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
    async getIssueDetail(code) {
        try {
            const res = await this.internal.mfdsGetIssueDetail({
                sCLMID: 'CLMMfdsGetIssueDetail',
                sTargetIssueCode: code,
                sJsonOfmt: '4'
            });
            await this.saveSession(); // Save p_no
            if (res.aCLMMfdsIssueDetail && Array.isArray(res.aCLMMfdsIssueDetail)) {
                return mapper_1.TachibanaMapper.mapIssueDetail(res.aCLMMfdsIssueDetail[0]);
            }
            return null;
        }
        catch (e) {
            console.error(`Failed to get issue detail for ${code}:`, e);
            throw e;
        }
    }
    /**
     * Get Current Market Price
     */
    async getStockQuote(code) {
        try {
            const res = await this.internal.mfdsGetMarketPrice({
                sCLMID: 'CLMMfdsGetMarketPrice',
                sTargetIssueCode: code,
                sTargetColumn: 'pDPP,pPRP,pDOP,pDHP,pDLP,pDV,pDYD,pDYP',
                sJsonOfmt: '4'
            });
            await this.saveSession();
            if (res.aCLMMfdsMarketPrice && Array.isArray(res.aCLMMfdsMarketPrice)) {
                return mapper_1.TachibanaMapper.mapStockQuote(res.aCLMMfdsMarketPrice[0]);
            }
            return null;
        }
        catch (e) {
            console.error(`Failed to get quote for ${code}:`, e);
            throw e;
        }
    }
    /**
     * Get Market History
     */
    async getHistory(code, days = 30) {
        try {
            const res = await this.internal.mfdsGetMarketPriceHistory({
                sCLMID: 'CLMMfdsGetMarketPriceHistory',
                sIssueCode: code,
                sSizyouC: '00', // Default market?
                sJsonOfmt: '4'
            });
            await this.saveSession();
            const list = res.aCLMMfdsMarketPriceHistory;
            if (list && Array.isArray(list)) {
                // Determine order
                const mapped = list.map((item) => mapper_1.TachibanaMapper.mapStockHistory(item));
                // Sort by date desc
                mapped.sort((a, b) => b.date.localeCompare(a.date));
                return mapped.slice(0, days);
            }
            return [];
        }
        catch (e) {
            console.error(`Failed to get history for ${code}:`, e);
            throw e;
        }
    }
    /**
     * Get News Headlines
     */
    async getNews(code) {
        try {
            // Use sJsonOfmt 4 for consistnecy
            const res = await this.internal.mfdsGetNewsHead({
                sCLMID: 'CLMMfdsGetNewsHead',
                p_IS: code,
                p_REC_LIMT: '10',
                sJsonOfmt: '4'
            });
            await this.saveSession();
            const list = res.aCLMMfdsNewsHead;
            if (list && Array.isArray(list)) {
                return list.map((item) => mapper_1.TachibanaMapper.mapNewsHeadline(item));
            }
            return [];
        }
        catch (e) {
            console.error(`Failed to get news for ${code}:`, e);
            throw e;
        }
    }
}
exports.Tachibana = Tachibana;
