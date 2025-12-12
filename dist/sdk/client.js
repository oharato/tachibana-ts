"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TachibanaClient = void 0;
const axios_1 = __importDefault(require("axios"));
const iconv = __importStar(require("iconv-lite"));
class TachibanaClient {
    client;
    // Virtual URLs from Login Response
    authUrl = 'https://kabuka.e-shiten.jp/e_api_v4r8/auth/'; // Default v4r8
    requestUrl = '';
    masterUrl = '';
    priceUrl = '';
    eventUrl = '';
    // Request Sequence Number
    p_no_counter = 1;
    constructor(baseURL) {
        if (baseURL)
            this.authUrl = baseURL;
        this.client = axios_1.default.create();
    }
    getNextPNo() {
        return (this.p_no_counter++).toString();
    }
    setVirtualUrls(urls) {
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
    getPNo() {
        return this.p_no_counter;
    }
    setPNo(p_no) {
        this.p_no_counter = p_no;
    }
    mapResponse(res) {
        // Known minified key mappings based on observation
        const MAPPING = {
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
        const mapped = { ...res };
        for (const [key, val] of Object.entries(res)) {
            if (MAPPING[key]) {
                mapped[MAPPING[key]] = val;
            }
        }
        return mapped;
    }
    /**
         * ログイン
         * Category: Auth
         */
    async authLogin(req) {
        const url = this.authUrl;
        if (!url)
            throw new Error("URL for category Auth is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * ログアウト
         * Category: Auth
         */
    async authLogout(req) {
        const url = this.authUrl;
        if (!url)
            throw new Error("URL for category Auth is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 株式新規注文
         * Category: Request
         */
    async kabuNewOrder(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 株式訂正注文
         * Category: Request
         */
    async kabuCorrectOrder(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 株式取消注文
         * Category: Request
         */
    async kabuCancelOrder(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 株式一括取消
         * Category: Request
         */
    async kabuCancelOrderAll(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 現物保有銘柄一覧
         * Category: Request
         */
    async genbutuKabuList(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 信用建玉一覧
         * Category: Request
         */
    async shinyouTategyokuList(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 買余力
         * Category: Request
         */
    async zanKaiKanougaku(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 建余力＆本日維持率
         * Category: Request
         */
    async zanShinkiKanoIjiritu(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 売却可能数量
         * Category: Request
         */
    async zanUriKanousuu(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 注文一覧
         * Category: Request
         */
    async orderList(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 注文約定一覧（詳細）
         * Category: Request
         */
    async orderListDetail(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 可能額サマリー
         * Category: Request
         */
    async zanKaiSummary(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 可能額推移
         * Category: Request
         */
    async zanKaiKanougakuSuii(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 現物株式買付可能額詳細
         * Category: Request
         */
    async zanKaiGenbutuKaitukeSyousai(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 信用新規建て可能額詳細
         * Category: Request
         */
    async zanKaiSinyouSinkidateSyousai(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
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
    async zanRealHosyoukinRitu(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * マスタ情報問合取得
         * Category: Request
         */
    async mfdsGetMasterData(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * ニュースヘッダー問合取得
         * Category: Request
         */
    async mfdsGetNewsHead(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * ニュースボディー問合取得
         * Category: Request
         */
    async mfdsGetNewsBody(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 銘柄詳細情報問合取得
         * Category: Request
         */
    async mfdsGetIssueDetail(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 証金残情報問合取得
         * Category: Request
         */
    async mfdsGetSyoukinZan(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 信用残情報問合取得
         * Category: Request
         */
    async mfdsGetShinyouZan(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 逆日歩情報問合取得
         * Category: Request
         */
    async mfdsGetHibuInfo(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 時価情報問合取得
         * Category: Request
         */
    async mfdsGetMarketPrice(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
    /**
         * 蓄積情報問合取得
         * Category: Request
         */
    async mfdsGetMarketPriceHistory(req) {
        const url = this.requestUrl;
        if (!url)
            throw new Error("URL for category Request is not set. Please login first or set it manually.");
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
                return params;
            },
            responseType: 'arraybuffer'
        });
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }
}
exports.TachibanaClient = TachibanaClient;
