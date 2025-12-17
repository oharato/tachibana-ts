import axios, { AxiosInstance } from 'axios';
import * as iconv from 'iconv-lite';
import * as readline from 'readline';
import { CLMAuthLoginRequest, CLMAuthLoginAck, CLMAuthLogoutRequest, CLMAuthLogoutAck, CLMKabuNewOrder, CLMKabuCorrectOrder, CLMKabuCancelOrder, CLMKabuCancelOrderAll, CLMGenbutuKabuList, CLMShinyouTategyokuList, CLMZanKaiKanougaku, CLMZanShinkiKanoIjiritu, CLMZanUriKanousuu, CLMOrderList, CLMOrderListDetail, CLMZanKaiSummary, CLMZanKaiKanougakuSuii, CLMZanKaiGenbutuKaitukeSyousai, CLMZanKaiSinyouSinkidateSyousai, CLMZanRealHosyoukinRitu, CLMMfdsGetMasterData, CLMMfdsGetNewsHead, CLMMfdsGetNewsBody, CLMMfdsGetIssueDetail, CLMMfdsGetSyoukinZan, CLMMfdsGetShinyouZan, CLMMfdsGetHibuInfo, CLMMfdsGetMarketPrice, CLMMfdsGetMarketPriceHistory } from './types';

export class SessionExpiredError extends Error {
    constructor(message?: string) {
        super(message || 'Session expired (p_errno: 2)');
        this.name = 'SessionExpiredError';
    }
}

export class TachibanaClient {
    private client: AxiosInstance;

    // Virtual URLs from Login Response
    private authUrl: string = 'https://kabuka.e-shiten.jp/e_api_v4r8/auth/'; // Default v4r8
    private requestUrl: string = '';
    private masterUrl: string = '';
    private priceUrl: string = '';
    private eventUrl: string = '';

    // Request Sequence Number
    private p_no_counter: number = 1;

    constructor(baseURL?: string) {
        if (baseURL) this.authUrl = baseURL;
        this.client = axios.create();
    }

    private getNextPNo(): string {
        return (this.p_no_counter++).toString();
    }


    setVirtualUrls(urls: { request: string, master: string, price: string, event: string }) {
        this.requestUrl = urls.request;
        this.masterUrl = urls.master;
        this.priceUrl = urls.price;
        this.eventUrl = urls.event;
    }

    getVirtualUrls() {
        return {
            request: this.requestUrl,
            master: this.masterUrl,
            price: this.priceUrl,
            event: this.eventUrl
        };
    }

    getPNo(): number {
        return this.p_no_counter;
    }

    setPNo(p_no: number) {
        this.p_no_counter = p_no;
    }


    private mapResponse(res: any): any {
        // Known minified key mappings based on observation
        const MAPPING: { [key: string]: string } = {
            '287': 'sResultCode',
            '334': 'sCLMID',
            '375': 'sZyoutoekiKazeiC',
            '377': 'sSecondPasswordOmit',
            '424': 'sSogoKouzaKubun',
            '430': 'sHogoAdukariKouzaKubun',
            '493': 'sFurikaeKouzaKubun',
            '519': 'sGaikokuKouzaKubun',
            '549': 'sLastLoginDate',
            '551': 'sMRFKouzaKubun',
            '552': 'sTokuteiKouzaKubunGenbutu',
            '688': 'sWarningCode', // or detailed error? 
            '689': 'sWarningText', // or detailed error text?
            '696': 'sTokuteiKouzaKubunSinyou',
            '700': 'sTokuteiKouzaKubunTousin',
            '721': 'sTokuteiHaitouKouzaKubun',
            '736': 'sTokuteiKanriKouzaKubun',
            '817': 'sSinyouKouzaKubun',
            '819': 'sSakopKouzaKubun',
            '820': 'sMMFKouzaKubun',
            '821': 'sTyukokufKouzaKubun',
            '822': 'sKawaseKouzaKubun',
            '835': 'sHikazeiKouzaKubun',
            '868': 'sUrlEvent',
            '869': 'sUrlEventWebSocket',
            '870': 'sUrlMaster',
            '871': 'sUrlPrice',
            '872': 'sUrlRequest',
            '928': 'sKinsyouhouMidokuFlg'
        };

        const mapped: any = { ...res };
        for (const [key, val] of Object.entries(res)) {
            if (MAPPING[key]) {
                mapped[MAPPING[key]] = val;
            }
        }
        return mapped;
    }

    /**
     * Helper to send request, handle encoding, and check for errors
     */
    private async sendRequest<T>(url: string, req: any): Promise<T> {
        // Helper to format date: yyyy.mm.dd-hh:mn:ss.ttt
        const now = new Date();
        const yyyy = now.getFullYear();
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const dd = String(now.getDate()).padStart(2, '0');
        const hh = String(now.getHours()).padStart(2, '0');
        const mn = String(now.getMinutes()).padStart(2, '0');
        const ss = String(now.getSeconds()).padStart(2, '0');
        const ttt = String(now.getMilliseconds()).padStart(3, '0');
        const p_sd_date = `${yyyy}.${mm}.${dd}-${hh}:${mn}:${ss}.${ttt}`;

        // Construct full request object
        const fullReq = {
            ...req,
            p_no: this.getNextPNo(),
            p_sd_date: p_sd_date
        };

        const jsonStr = JSON.stringify(fullReq);

        const response = await this.client.get(url, {
            params: jsonStr,
            paramsSerializer: (params) => {
                return params as unknown as string;
            },
            responseType: 'arraybuffer'
        });

        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);

        // Check for session expiration
        if (parsed.p_errno === '2') {
            throw new SessionExpiredError();
        }

        return this.mapResponse(parsed);
    }

    /**
     * Wait for user to confirm phone authentication
     */
    async waitPhoneAuthConfirmation(): Promise<void> {
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        return new Promise((resolve) => {
            rl.question('Please complete phone authentication and press Enter...', () => {
                rl.close();
                resolve();
            });
        });
    }

    /**
         * ログイン
         * Category: Auth
         */
    async authLogin(req: CLMAuthLoginRequest): Promise<CLMAuthLoginAck> {
        const url = this.authUrl;
        if (!url) throw new Error("URL for category Auth is not set. Please login first or set it manually.");
        return this.sendRequest<CLMAuthLoginAck>(url, req);
    }

    /**
         * ログアウト
         * Category: Auth
         */
    async authLogout(req: CLMAuthLogoutRequest): Promise<CLMAuthLogoutAck> {
        const url = this.authUrl;
        if (!url) throw new Error("URL for category Auth is not set. Please login first or set it manually.");
        return this.sendRequest<CLMAuthLogoutAck>(url, req);
    }

    /**
         * 株式新規注文
         * Category: Request
         */
    async kabuNewOrder(req: CLMKabuNewOrder): Promise<CLMKabuNewOrder> {
        const url = this.requestUrl;
        if (!url) throw new Error("URL for category Request is not set. Please login first or set it manually.");
        return this.sendRequest<CLMKabuNewOrder>(url, req);
    }

    /**
         * 株式訂正注文
         * Category: Request
         */
    async kabuCorrectOrder(req: CLMKabuCorrectOrder): Promise<CLMKabuCorrectOrder> {
        const url = this.requestUrl;
        if (!url) throw new Error("URL for category Request is not set. Please login first or set it manually.");
        return this.sendRequest<CLMKabuCorrectOrder>(url, req);
    }

    /**
         * 株式取消注文
         * Category: Request
         */
    async kabuCancelOrder(req: CLMKabuCancelOrder): Promise<CLMKabuCancelOrder> {
        const url = this.requestUrl;
        if (!url) throw new Error("URL for category Request is not set. Please login first or set it manually.");
        return this.sendRequest<CLMKabuCancelOrder>(url, req);
    }

    /**
         * 株式一括取消
         * Category: Request
         */
    async kabuCancelOrderAll(req: CLMKabuCancelOrderAll): Promise<CLMKabuCancelOrderAll> {
        const url = this.requestUrl;
        if (!url) throw new Error("URL for category Request is not set. Please login first or set it manually.");
        return this.sendRequest<CLMKabuCancelOrderAll>(url, req);
    }

    /**
         * 現物保有銘柄一覧
         * Category: Request
         */
    async genbutuKabuList(req: CLMGenbutuKabuList): Promise<CLMGenbutuKabuList> {
        const url = this.requestUrl;
        if (!url) throw new Error("URL for category Request is not set. Please login first or set it manually.");
        return this.sendRequest<CLMGenbutuKabuList>(url, req);
    }

    /**
         * 信用建玉一覧
         * Category: Request
         */
    async shinyouTategyokuList(req: CLMShinyouTategyokuList): Promise<CLMShinyouTategyokuList> {
        const url = this.requestUrl;
        if (!url) throw new Error("URL for category Request is not set. Please login first or set it manually.");
        return this.sendRequest<CLMShinyouTategyokuList>(url, req);
    }

    /**
         * 買余力
         * Category: Request
         */
    async zanKaiKanougaku(req: CLMZanKaiKanougaku): Promise<CLMZanKaiKanougaku> {
        const url = this.requestUrl;
        if (!url) throw new Error("URL for category Request is not set. Please login first or set it manually.");
        return this.sendRequest<CLMZanKaiKanougaku>(url, req);
    }

    /**
         * 建余力＆本日維持率
         * Category: Request
         */
    async zanShinkiKanoIjiritu(req: CLMZanShinkiKanoIjiritu): Promise<CLMZanShinkiKanoIjiritu> {
        const url = this.requestUrl;
        if (!url) throw new Error("URL for category Request is not set. Please login first or set it manually.");
        return this.sendRequest<CLMZanShinkiKanoIjiritu>(url, req);
    }

    /**
         * 売却可能数量
         * Category: Request
         */
    async zanUriKanousuu(req: CLMZanUriKanousuu): Promise<CLMZanUriKanousuu> {
        const url = this.requestUrl;
        if (!url) throw new Error("URL for category Request is not set. Please login first or set it manually.");
        return this.sendRequest<CLMZanUriKanousuu>(url, req);
    }

    /**
         * 注文一覧
         * Category: Request
         */
    async orderList(req: CLMOrderList): Promise<CLMOrderList> {
        const url = this.requestUrl;
        if (!url) throw new Error("URL for category Request is not set. Please login first or set it manually.");
        return this.sendRequest<CLMOrderList>(url, req);
    }

    /**
         * 注文約定一覧（詳細）
         * Category: Request
         */
    async orderListDetail(req: CLMOrderListDetail): Promise<CLMOrderListDetail> {
        const url = this.requestUrl;
        if (!url) throw new Error("URL for category Request is not set. Please login first or set it manually.");
        return this.sendRequest<CLMOrderListDetail>(url, req);
    }

    /**
         * 可能額サマリー
         * Category: Request
         */
    async zanKaiSummary(req: CLMZanKaiSummary): Promise<CLMZanKaiSummary> {
        const url = this.requestUrl;
        if (!url) throw new Error("URL for category Request is not set. Please login first or set it manually.");
        return this.sendRequest<CLMZanKaiSummary>(url, req);
    }

    /**
         * 可能額推移
         * Category: Request
         */
    async zanKaiKanougakuSuii(req: CLMZanKaiKanougakuSuii): Promise<CLMZanKaiKanougakuSuii> {
        const url = this.requestUrl;
        if (!url) throw new Error("URL for category Request is not set. Please login first or set it manually.");
        return this.sendRequest<CLMZanKaiKanougakuSuii>(url, req);
    }

    /**
         * 現物株式買付可能額詳細
         * Category: Request
         */
    async zanKaiGenbutuKaitukeSyousai(req: CLMZanKaiGenbutuKaitukeSyousai): Promise<CLMZanKaiGenbutuKaitukeSyousai> {
        const url = this.requestUrl;
        if (!url) throw new Error("URL for category Request is not set. Please login first or set it manually.");
        return this.sendRequest<CLMZanKaiGenbutuKaitukeSyousai>(url, req);
    }

    /**
         * 信用新規建て可能額詳細
         * Category: Request
         */
    async zanKaiSinyouSinkidateSyousai(req: CLMZanKaiSinyouSinkidateSyousai): Promise<CLMZanKaiSinyouSinkidateSyousai> {
        const url = this.requestUrl;
        if (!url) throw new Error("URL for category Request is not set. Please login first or set it manually.");

        // Helper to format date: yyyy.mm.dd-hh:mn:ss.ttt
        const now = new Date();
        const yyyy = now.getFullYear();
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const dd = String(now.getDate()).padStart(2, '0');
        const hh = String(now.getHours()).padStart(2, '0');
        const mn = String(now.getMinutes()).padStart(2, '0');
        const ss = String(now.getSeconds()).padStart(2, '0');
        const ttt = String(now.getMilliseconds()).padStart(3, '0');
        const p_sd_date = `${yyyy}.${mm}.${dd}-${hh}:${mn}:${ss}.${ttt}`;

        // Construct full request object
        const fullReq = {
            // @ts-ignore
            ...req,
            p_no: this.getNextPNo(),
            p_sd_date: p_sd_date
        };

        const jsonStr = JSON.stringify(fullReq);

        const response = await this.client.get(url, {
            params: jsonStr,
            paramsSerializer: (params) => {
                return params as unknown as string;
            },
            responseType: 'arraybuffer'
        });

        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }

    /**
         * リアル保証金率
         * Category: Request
         */
    async zanRealHosyoukinRitu(req: CLMZanRealHosyoukinRitu): Promise<CLMZanRealHosyoukinRitu> {
        const url = this.requestUrl;
        if (!url) throw new Error("URL for category Request is not set. Please login first or set it manually.");
        return this.sendRequest<CLMZanRealHosyoukinRitu>(url, req);
    }

    /**
         * マスタ情報問合取得
         * Category: Request
         */
    async mfdsGetMasterData(req: CLMMfdsGetMasterData): Promise<CLMMfdsGetMasterData> {
        const url = this.masterUrl;
        if (!url) throw new Error("URL for category Master is not set. Please login first or set it manually.");
        return this.sendRequest<CLMMfdsGetMasterData>(url, req);
    }

    /**
         * ニュースヘッダー問合取得
         * Category: Request
         */
    async mfdsGetNewsHead(req: CLMMfdsGetNewsHead): Promise<CLMMfdsGetNewsHead> {
        const url = this.masterUrl;
        if (!url) throw new Error("URL for category Master is not set. Please login first or set it manually.");
        return this.sendRequest<CLMMfdsGetNewsHead>(url, req);
    }

    /**
         * ニュースボディー問合取得
         * Category: Request
         */
    async mfdsGetNewsBody(req: CLMMfdsGetNewsBody): Promise<CLMMfdsGetNewsBody> {
        const url = this.masterUrl;
        if (!url) throw new Error("URL for category Master is not set. Please login first or set it manually.");
        return this.sendRequest<CLMMfdsGetNewsBody>(url, req);
    }

    /**
         * 銘柄詳細情報問合取得
         * Category: Request
         */
    async mfdsGetIssueDetail(req: CLMMfdsGetIssueDetail): Promise<CLMMfdsGetIssueDetail> {
        const url = this.masterUrl;
        if (!url) throw new Error("URL for category Master is not set. Please login first or set it manually.");
        return this.sendRequest<CLMMfdsGetIssueDetail>(url, req);
    }

    /**
         * 証金残情報問合取得
         * Category: Request
         */
    async mfdsGetSyoukinZan(req: CLMMfdsGetSyoukinZan): Promise<CLMMfdsGetSyoukinZan> {
        const url = this.masterUrl;
        if (!url) throw new Error("URL for category Master is not set. Please login first or set it manually.");
        return this.sendRequest<CLMMfdsGetSyoukinZan>(url, req);
    }

    /**
         * 信用残情報問合取得
         * Category: Request
         */
    async mfdsGetShinyouZan(req: CLMMfdsGetShinyouZan): Promise<CLMMfdsGetShinyouZan> {
        const url = this.masterUrl;
        if (!url) throw new Error("URL for category Master is not set. Please login first or set it manually.");
        return this.sendRequest<CLMMfdsGetShinyouZan>(url, req);
    }

    /**
         * 逆日歩情報問合取得
         * Category: Request
         */
    async mfdsGetHibuInfo(req: CLMMfdsGetHibuInfo): Promise<CLMMfdsGetHibuInfo> {
        const url = this.masterUrl;
        if (!url) throw new Error("URL for category Master is not set. Please login first or set it manually.");
        return this.sendRequest<CLMMfdsGetHibuInfo>(url, req);
    }

    /**
         * 時価情報問合取得
         * Category: Request
         */
    async mfdsGetMarketPrice(req: CLMMfdsGetMarketPrice): Promise<CLMMfdsGetMarketPrice> {
        const url = this.priceUrl;
        if (!url) throw new Error("URL for category Price is not set. Please login first or set it manually.");
        return this.sendRequest<CLMMfdsGetMarketPrice>(url, req);
    }

    /**
         * 蓄積情報問合取得
         * Category: Request
         */
    async mfdsGetMarketPriceHistory(req: CLMMfdsGetMarketPriceHistory): Promise<CLMMfdsGetMarketPriceHistory> {
        const url = this.priceUrl;
        if (!url) throw new Error("URL for category Price is not set. Please login first or set it manually.");
        return this.sendRequest<CLMMfdsGetMarketPriceHistory>(url, req);
    }
}
