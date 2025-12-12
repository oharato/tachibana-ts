/**
 * 銘柄の基本情報
 */
export interface StockDetail {
    /** 銘柄コード */
    code: string;
    name?: string;
    
    // Original fields
    epsForecast?: string;
    perForecast?: string;
    pbrActual?: string;
    dividendYieldForecast?: string;

    // Enriched fields
    /** 市場コード */
    marketCode?: string; // sSizyouC
    /** 単元株数 */
    unitShares?: string; // pSPUO/pSPUC or similar? Not in types.ts explicitly but typical.
    
    /** ROE予想 */
    roeForecast?: string; // pROEL
    /** 年初来高値 */
    yearHigh?: number; // pYHPR
    /** 年初来高値日 (YYYY/MM/DD) */
    yearHighDate?: string; // pYHPD
    /** 年初来安値 */
    yearLow?: number; // pYLPR
    /** 年初来安値日 (YYYY/MM/DD) */
    yearLowDate?: string; // pYLPD
}

/**
 * 現在の株価情報
 */
export interface StockQuote {
    /** 銘柄コード */
    code: string;
    /** 現在値 */
    current: number; // pDPP
    /** 始値 */
    open: number;    // pDOP
    /** 高値 */
    high: number;    // pDHP
    /** 安値 */
    low: number;     // pDLP
    /** 出来高 */
    volume: number;  // pDV
    /** 売買代金（もしあれば） */
    tradingValue?: number;

    // Enriched fields
    /** 前日終値 */
    prevClose?: number; // pPRP
    /** 前日比 */
    change?: number; // pDYD
    /** 前日比％ */
    changePercent?: number; // pDYP
}

/**
 * 過去の株価データ（日足など）
 */
export interface StockHistory {
    /** 日付 (YYYYMMDD) */
    date: string;
    /** 始値 */
    open: number;
    /** 高値 */
    high: number;
    /** 安値 */
    low: number;
    /** 終値 */
    close: number;
    /** 出来高 */
    volume: number;
}

/**
 * ニュースヘッドライン
 */
export interface NewsHeadline {
    /** ニュースID */
    id: string;
    /** タイトル */
    title: string;
    /** 日付 (YYYYMMDD) */
    date: string;
    /** 時刻 (HHMMSS) */
    time: string;
    /** ジャンルコード (旧 p_GNL) */
    genreCode: string;
    /** ジャンル名 (マッピング後) */
    genre: string;
}

/**
 * ニュース本文
 */
export interface NewsBody extends NewsHeadline {
    /** 本文 */
    body: string;
}
