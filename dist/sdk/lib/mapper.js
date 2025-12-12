"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TachibanaMapper = void 0;
const iconv_lite_1 = __importDefault(require("iconv-lite"));
class TachibanaMapper {
    static mapIssueDetail(raw) {
        // Raw is expected to be a single item from aCLMMfdsIssueDetail
        if (!raw)
            return null;
        // sJsonOfmt: '4' based mapping based on observation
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
        const item = {};
        for (const [k, v] of Object.entries(raw)) {
            const newKey = MAPPING[k] || k;
            item[newKey] = v;
        }
        return {
            code: item['Code'] || raw['sIssueCode'],
            name: raw['sIssueName'],
            epsForecast: item['EPS_Forecast'],
            perForecast: item['PER_Forecast'],
            pbrActual: item['PBR_Actual'],
            dividendYieldForecast: item['Yield_Dividend_Forecast'],
            roeForecast: item['ROE_Forecast'],
            // Remove commas before parsing float
            yearHigh: parseFloat((item['YearHighPrice'] || '').replace(/,/g, '')) || undefined,
            yearHighDate: item['YearHighDate'],
            yearLow: parseFloat((item['YearLowPrice'] || '').replace(/,/g, '')) || undefined,
            yearLowDate: item['YearLowDate']
        };
    }
    static mapStockQuote(raw) {
        // Raw is item from aCLMMfdsMarketPrice
        if (!raw)
            return null;
        return {
            code: raw['sIssueCode'],
            open: parseFloat((raw['pDOP'] || '').replace(/,/g, '')) || 0,
            high: parseFloat((raw['pDHP'] || '').replace(/,/g, '')) || 0,
            low: parseFloat((raw['pDLP'] || '').replace(/,/g, '')) || 0,
            current: parseFloat((raw['pDPP'] || '').replace(/,/g, '')) || 0,
            volume: parseFloat((raw['pDV'] || '').replace(/,/g, '')) || 0,
            prevClose: parseFloat((raw['pPRP'] || '').replace(/,/g, '')) || undefined,
            change: parseFloat((raw['pDYD'] || '').replace(/,/g, '')) || undefined,
            changePercent: parseFloat((raw['pDYP'] || '').replace(/,/g, '')) || undefined
        };
    }
    static mapStockHistory(raw) {
        // Raw is item from aCLMMfdsMarketPriceHistory
        return {
            date: raw['sDate'],
            open: parseFloat(raw['pDOP']) || 0,
            high: parseFloat(raw['pDHP']) || 0,
            low: parseFloat(raw['pDLP']) || 0,
            close: parseFloat(raw['pDPP']) || 0,
            volume: parseFloat(raw['pDV']) || 0
        };
    }
    static mapNewsHeadline(raw) {
        // Raw is item from aCLMMfdsNewsHead
        let title = raw['p_HDL'] || '';
        // Safe Decode logic for title (Base64 -> Shift_JIS)
        if (title) {
            try {
                // 1. Base64 Decode
                const buf = Buffer.from(title, 'base64');
                const urlEncodedStr = buf.toString('ascii');
                // 2. Decode URL-encoded bytes manually (handling %XX)
                const rawBytes = [];
                for (let i = 0; i < urlEncodedStr.length; i++) {
                    if (urlEncodedStr[i] === '%' && i + 2 < urlEncodedStr.length) {
                        try {
                            const code = urlEncodedStr.slice(i + 1, i + 3);
                            rawBytes.push(parseInt(code, 16));
                            i += 2;
                        }
                        catch {
                            rawBytes.push(urlEncodedStr.charCodeAt(i));
                        }
                    }
                    else {
                        rawBytes.push(urlEncodedStr.charCodeAt(i));
                    }
                }
                const finalBuf = Buffer.from(rawBytes);
                // 3. Decode Shift_JIS
                title = iconv_lite_1.default.decode(finalBuf, 'Shift_JIS');
            }
            catch (e) {
                console.warn('News title decode failed:', e);
                // Keep original if fail
            }
        }
        // Map Genre Codes
        const genreMap = {
            '61203': '決算',
            '61299': 'その他',
            // Add more as discovered
        };
        const genreCode = raw['p_GNL'] || '';
        // Often comes as "61203|61299"
        const codes = genreCode.split('|');
        const genreNames = codes.map((c) => genreMap[c] || c).join(', ');
        return {
            id: raw['p_ID'],
            title: title,
            date: raw['p_DT'],
            time: raw['p_TM'],
            genreCode: genreCode,
            genre: genreNames
        };
    }
}
exports.TachibanaMapper = TachibanaMapper;
