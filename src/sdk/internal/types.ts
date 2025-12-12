export interface CLMAuthLoginRequest {
/**
 * 機能ＩＤ
 * CLMAuthLoginRequest |
 */
sCLMID: string;
/**
 * ログインユーザー
 * e支店口座のログインＩＤ |
 */
sUserId: string;
/**
 * ログインパスワード
 * e支店口座のログインパスワード |
 */
sPassword: string;
}

export interface CLMAuthLoginAck {
/**
 * 機能ＩＤ
 * CLMAuthLoginAck |
 */
sCLMID: string;
/**
 * 結果コード
 * 業務処理．エラーコード<br>0:正常<br>上記以外は[結果コード、警告コード表](#sResultCode)参照<br> |
 */
sResultCode: string;
/**
 * 結果テキスト
 * 「結果コード」に対応するテキスト<br>正常:""<br> |
 */
sResultText: string;
/**
 * 譲渡益課税区分
 * 1：特定<br>3：一般<br>5：NISA<br> |
 */
sZyoutoekiKazeiC: string;
/**
 * 暗証番号省略有無Ｃ
 * 0：無<br>※0：固定値とする。<br>　各注文入力において第二パスワードの入力が必須。<br>※ｅ支店・ＡＰＩ利用の際は、e支店Webサイトより<br>　\[お客様情報\]-\[設定情報\]-\[第二暗証番号\]から、<br>　暗証番号省略を無効に設定。<br> |
 */
sSecondPasswordOmit: string;
/**
 * 最終ログイン日時
 * YYYYMMDDHHMMSS<br>00000000000000<br> |
 */
sLastLoginDate: string;
/**
 * 総合口座開設区分
 * 0：未開設<br>1：開設<br> |
 */
sSogoKouzaKubun: string;
/**
 * 保護預り口座開設区分
 * 0：未開設<br>1：開設<br> |
 */
sHogoAdukariKouzaKubun: string;
/**
 * 振替決済口座開設区分
 * 0：未開設<br>1：開設<br> |
 */
sFurikaeKouzaKubun: string;
/**
 * 外国口座開設区分
 * 0：未開設<br>1：開設<br> |
 */
sGaikokuKouzaKubun: string;
/**
 * ＭＲＦ口座開設区分
 * 0：未開設<br>1：開設<br> |
 */
sMRFKouzaKubun: string;
/**
 * 特定口座区分現物
 * 0：一般<br>1：特定源泉徴収なし<br>2：特定源泉徴収あり<br> |
 */
sTokuteiKouzaKubunGenbutu: string;
/**
 * 特定口座区分信用
 * 0：一般<br>1：特定源泉徴収なし<br>2：特定源泉徴収あり<br> |
 */
sTokuteiKouzaKubunSinyou: string;
/**
 * 特定口座区分投信
 * 0：一般<br>1：特定源泉徴収なし<br>2：特定源泉徴収あり<br> |
 */
sTokuteiKouzaKubunTousin: string;
/**
 * 配当特定口座区分
 * 0：未開設<br>1：開設<br> |
 */
sTokuteiHaitouKouzaKubun: string;
/**
 * 特定管理口座開設区分
 * 0：未開設<br>1：開設<br> |
 */
sTokuteiKanriKouzaKubun: string;
/**
 * 信用取引口座開設区分
 * 0：未開設<br>1：開設<br> |
 */
sSinyouKouzaKubun: string;
/**
 * 先物ＯＰ口座開設区分
 * 0：未開設<br>1：開設<br> |
 */
sSakopKouzaKubun: string;
/**
 * ＭＭＦ口座開設区分
 * 0：未開設<br>1：開設<br> |
 */
sMMFKouzaKubun: string;
/**
 * 中国Ｆ口座開設区分
 * 0：未開設<br>1：開設<br> |
 */
sTyukokufKouzaKubun: string;
/**
 * 為替保証金口座開設区分
 * 0：未開設<br>1：開設<br> |
 */
sKawaseKouzaKubun: string;
/**
 * 非課税口座開設区分
 * 0：未開設<br>1：開設<br>※ＮＩＳＡ口座の開設有無を示す。<br> |
 */
sHikazeiKouzaKubun: string;
/**
 * 金商法交付書面未読フラグ
 * 1：未読（標準Ｗｅｂを起動し書面確認実行必須）<br>0：既読<br>※未読の場合、ｅ支店・ＡＰＩは利用不可のため<br>　仮想ＵＲＬは発行されず""を設定。<br>※既読の場合、ｅ支店・ＡＰＩは利用可能となり<br>　仮想ＵＲＬを発行し設定。<br> |
 */
sKinsyouhouMidokuFlg: string;
/**
 * 仮想URL（REQUEST)
 * 業務機能　　（REQUEST I/F）仮想URL |
 */
sUrlRequest: string;
/**
 * 仮想URL（MASTER)
 * マスタ機能　（REQUEST I/F）仮想URL |
 */
sUrlMaster: string;
/**
 * 仮想URL（PRICE)
 * 時価情報機能（REQUEST I/F）仮想URL |
 */
sUrlPrice: string;
/**
 * 仮想URL（EVENT)
 * 注文約定通知（EVENT I/F）仮想URL |
 */
sUrlEvent: string;
/**
 * 仮想URL（EVENT-WebSocket)
 * 注文約定通知（EVENT I/F WebSocket版）仮想URL |
 */
sUrlEventWebSocket: string;
/**
 * 交付書面更新予定日
 * 標準Ｗｅｂの交付書面更新予定日決定後、該当日付を設定。<br>【注意】参照<br> |
 */
sUpdateInformWebDocument: string;
/**
 * ｅ支店・ＡＰＩリリース予定日
 * ｅ支店・ＡＰＩリリース予定日決定後、該当日付を設定。<br>【注意】参照<br> |
 */
sUpdateInformAPISpecFunction: string;
}

export interface CLMAuthLogoutRequest {
/**
 * 機能ＩＤ
 * CLMAuthLogoutRequest |
 */
sCLMID: string;
}

export interface CLMAuthLogoutAck {}

export interface CLMKabuNewOrder {}

export interface CLMKabuCorrectOrder {}

export interface CLMKabuCancelOrder {
/**
 * 機能ＩＤ
 * CLMKabuCancelOrder |
 */
sCLMID: string;
/**
 * 結果コード
 * CLMKabuNewOrder.sResultCode 参照 |
 */
sResultCode: string;
/**
 * 結果テキスト
 * CLMKabuNewOrder.sResultText 参照 |
 */
sResultText: string;
/**
 * 注文番号
 * 要求設定値 |
 */
sOrderNumber: string;
/**
 * 営業日
 * 要求設定値 |
 */
sEigyouDay: string;
/**
 * 注文受渡金額
 * 0～9999999999999999 |
 */
sOrderUkewatasiKingaku: string;
/**
 * 注文日時
 * YYYYMMDDHHMMSS |
 */
sOrderDate: string;
}

export interface CLMKabuCancelOrderAll {
/**
 * 機能ＩＤ
 * CLMKabuCancelOrderAll |
 */
sCLMID: string;
/**
 * 結果コード
 * CLMKabuNewOrder.sResultCode 参照 |
 */
sResultCode: string;
/**
 * 結果テキスト
 * CLMKabuNewOrder.sResultText 参照 |
 */
sResultText: string;
}

export interface CLMGenbutuKabuList {
/**
 * 評価損益
 * \-999999999999999～9999999999999999 |
 */
sUriOrderGaisanHyoukaSoneki: string;
/**
 * 評価損益率(%)
 * \-999999999.99～9999999999.99 |
 */
sUriOrderGaisanHyoukaSonekiRitu: string;
/**
 * 前日終値
 * 0.0000～999999999.9999<br>該当値取得不可時:""<br> |
 */
sSyuzituOwarine: string;
/**
 * 前日比
 * \-9999999.9999～99999999.9999<br>該当値取得不可時:""<br> |
 */
sZenzituHi: string;
/**
 * 前日比(%)
 * \-999.99～999.99<br>該当値取得不可時:""<br> |
 */
sZenzituHiPer: string;
/**
 * 騰落率Flag(%)
 * 以下フラグ値を設定<br>01：+5.01 以上<br>02：+3.01 ～+5.00<br>03：+2.01 ～+3.00<br>04：+1.01 ～+2.00<br>05：+0.01 ～+1.00<br>06：0 変化なし<br>07：-0.01 ～-1.00<br>08：-1.01 ～-2.00<br>09：-2.01 ～-3.00<br>10：-3.01 ～-5.00<br>11：-5.01 以下<br>前日比(%)取得不可時:""<br> |
 */
sUpDownFlag: string;
/**
 * 証金貸株残
 * 0～9999999999999<br>該当値取得不可時:""<br> |
 */
sNissyoukinKasikabuZan: string;
}

export interface CLMShinyouTategyokuList {
/**
 * 機能ＩＤ
 * CLMShinyouTategyokuList |
 */
sCLMID: string;
/**
 * 結果コード
 * CLMKabuNewOrder.sResultCode 参照 |
 */
sResultCode: string;
/**
 * 結果テキスト
 * CLMKabuNewOrder.sResultText 参照 |
 */
sResultText: string;
/**
 * 警告コード
 * CLMKabuNewOrder.sWarningCode 参照 |
 */
sWarningCode: string;
/**
 * 警告テキスト
 * CLMKabuNewOrder.sWarningTexts 参照 |
 */
sWarningTexts: string;
/**
 * 銘柄コード
 * 要求設定値 |
 */
sIssueCode: string;
/**
 * 売建代金合計
 * 0～9999999999999999 |
 */
sUritateDaikin: string;
/**
 * 買建代金合計
 * 0～9999999999999999 |
 */
sKaitateDaikin: string;
/**
 * 総代金合計
 * 0～9999999999999999 |
 */
sTotalDaikin: string;
/**
 * 評価損益合計\_売建
 * \-999999999999999～9999999999999999 |
 */
sHyoukaSonekiGoukeiUridate: string;
/**
 * 評価損益合計\_買建
 * \-999999999999999～9999999999999999 |
 */
sHyoukaSonekiGoukeiKaidate: string;
/**
 * 総評価損益合計
 * \-999999999999999～9999999999999999 |
 */
sTotalHyoukaSonekiGoukei: string;
/**
 * 特定口座残高評価損益合計
 * \-999999999999999～9999999999999999 |
 */
sTokuteiHyoukaSonekiGoukei: string;
/**
 * 一般口座残高評価損益合計
 * \-999999999999999～9999999999999999 |
 */
sIppanHyoukaSonekiGoukei: string;
/**
 * 信用建玉リスト
 * 以下項目を配列で応答、情報が無い場合は"" |
 */
aShinyouTategyokuList: {
/**
 * 警告コード
 * CLMKabuNewOrder.sWarningCode 参照 |
 */
sOrderWarningCode: string;
/**
 * 警告テキスト
 * CLMKabuNewOrder.sWarningTexts 参照 |
 */
sOrderWarningText: string;
/**
 * 建玉番号
 * 保有建玉番号 |
 */
sOrderTategyokuNumber: string;
/**
 * 銘柄コード
 * 保有銘柄コード |
 */
sOrderIssueCode: string;
/**
 * 市場
 * 00：東証 |
 */
sOrderSizyouC: string;
/**
 * 売買区分
 * CLMKabuNewOrder.sBaibaiKubun 参照 |
 */
sOrderBaibaiKubun: string;
/**
 * 弁済区分
 * 00：なし<br>26：制度信用6ヶ月<br>29：制度信用無期限<br>36：一般信用6ヶ月<br>39：一般信用無期限<br> |
 */
sOrderBensaiKubun: string;
/**
 * 譲渡益課税区分
 * 1：特定<br>3：一般<br>5：NISA<br>9：法人<br> |
 */
sOrderZyoutoekiKazeiC: string;
/**
 * 建株数
 * 0～9999999999999 |
 */
sOrderTategyokuSuryou: string;
/**
 * 建単価
 * 0.0000～999999999.9999 |
 */
sOrderTategyokuTanka: string;
/**
 * 評価単価
 * 0.0000～999999999.9999 |
 */
sOrderHyoukaTanka: string;
/**
 * 評価損益
 * \-999999999999999～9999999999999999 |
 */
sOrderGaisanHyoukaSoneki: string;
/**
 * 評価損益率(%)
 * \-999999999.99～9999999999.99 |
 */
sOrderGaisanHyoukaSonekiRitu: string;
/**
 * 建玉代金
 * 0～9999999999999999 |
 */
sTategyokuDaikin: string;
/**
 * 建手数料
 * 0～9999999999999999 |
 */
sOrderTateTesuryou: string;
/**
 * 順日歩
 * 0～9999999999999999 |
 */
sOrderZyunHibu: string;
/**
 * 逆日歩
 * 0～9999999999999999 |
 */
sOrderGyakuhibu: string;
/**
 * 書換料
 * 0～9999999999999999 |
 */
sOrderKakikaeryou: string;
/**
 * 管理費
 * 0～9999999999999999 |
 */
sOrderKanrihi: string;
/**
 * 貸株料
 * 0～9999999999999999 |
 */
sOrderKasikaburyou: string;
/**
 * その他
 * 0～9999999999999999 |
 */
sOrderSonota: string;
/**
 * 建日
 * YYYYMMDD<br>00000000<br> |
 */
sOrderTategyokuDay: string;
/**
 * 建玉期日日
 * YYYYMMDD<br>00000000：無期限<br> |
 */
sOrderTategyokuKizituDay: string;
/**
 * 建玉数量
 * 0～9999999999999 |
 */
sTategyokuSuryou: string;
/**
 * 約定返済株数
 * 0～9999999999999 |
 */
sOrderYakuzyouHensaiKabusu: string;
/**
 * 現引現渡株数
 * 0～9999999999999 |
 */
sOrderGenbikiGenwatasiKabusu: string;
/**
 * 注文中数量
 * 0～9999999999999 |
 */
sOrderOrderSuryou: string;
/**
 * 返済可能数量
 * 0～9999999999999 |
 */
sOrderHensaiKanouSuryou: string;
/**
 * 前日終値
 * 0.0000～999999999.9999<br>該当値取得不可時:""<br> |
 */
sSyuzituOwarine: string;
/**
 * 前日比
 * \-9999999.9999～99999999.9999<br>該当値取得不可時:""<br> |
 */
sZenzituHi: string;
/**
 * 前日比(%)
 * \-999.99～999.99<br>該当値取得不可時:""<br> |
 */
sZenzituHiPer: string;
/**
 * 騰落率Flag(%)
 * 以下フラグ値を設定<br>01：+5.01 以上<br>02：+3.01 ～+5.00<br>03：+2.01 ～+3.00<br>04：+1.01 ～+2.00<br>05：+0.01 ～+1.00<br>06：0 変化なし<br>07：-0.01 ～-1.00<br>08：-1.01 ～-2.00<br>09：-2.01 ～-3.00<br>10：-3.01 ～-5.00<br>11：-5.01 以下<br>前日比(%)取得不可時:""<br> |
 */
sUpDownFlag: string;
}[];
}

export interface CLMZanKaiKanougaku {
/**
 * 機能ＩＤ
 * CLMZanKaiKanougaku |
 */
sCLMID: string;
/**
 * 結果コード
 * CLMKabuNewOrder.sResultCode 参照 |
 */
sResultCode: string;
/**
 * 結果テキスト
 * CLMKabuNewOrder.sResultText 参照 |
 */
sResultText: string;
/**
 * 警告コード
 * CLMKabuNewOrder.sWarningCode 参照 |
 */
sWarningCode: string;
/**
 * 警告テキスト
 * CLMKabuNewOrder.sWarningTexts 参照 |
 */
sWarningTexts: string;
/**
 * 銘柄コード
 * 要求設定値 |
 */
sIssueCode: string;
/**
 * 市場
 * 要求設定値 |
 */
sSizyouC: string;
/**
 * 更新日時
 * YYYYMMDDHHMM |
 */
sSummaryUpdate: string;
/**
 * 株式現物買付可能額
 * 0～9999999999999999 |
 */
sSummaryGenkabuKaituke: string;
/**
 * NISA成長投資可能額
 * 0～9999999999999999 |
 */
sSummaryNseityouTousiKanougaku: string;
/**
 * 不足金発生フラグ
 * 0：未発生<br>1：発生<br> |
 */
sHusokukinHasseiFlg: string;
}

export interface CLMZanShinkiKanoIjiritu {
/**
 * 機能ＩＤ
 * CLMZanShinkiKanoIjiritu |
 */
sCLMID: string;
/**
 * 結果コード
 * CLMKabuNewOrder.sResultCode 参照 |
 */
sResultCode: string;
/**
 * 結果テキスト
 * CLMKabuNewOrder.sResultText 参照 |
 */
sResultText: string;
/**
 * 警告コード
 * CLMKabuNewOrder.sWarningCode 参照 |
 */
sWarningCode: string;
/**
 * 警告テキスト
 * CLMKabuNewOrder.sWarningTexts 参照 |
 */
sWarningTexts: string;
/**
 * 銘柄コード
 * 要求設定値 |
 */
sIssueCode: string;
/**
 * 市場
 * 要求設定値 |
 */
sSizyouC: string;
/**
 * 更新日時
 * YYYYMMDDHHMM |
 */
sSummaryUpdate: string;
/**
 * 信用新規建可能額
 * 0～9999999999999999 |
 */
sSummarySinyouSinkidate: string;
/**
 * 委託保証金率(%)
 * 0.00～9999999999.99 |
 */
sItakuhosyoukin: string;
/**
 * 追証フラグ
 * 0：未確定<br>1：確定<br> |
 */
sOisyouKakuteiFlg: string;
}

export interface CLMZanUriKanousuu {
/**
 * 機能ＩＤ
 * CLMZanUriKanousuu |
 */
sCLMID: string;
/**
 * 結果コード
 * CLMKabuNewOrder.sResultCode 参照 |
 */
sResultCode: string;
/**
 * 結果テキスト
 * CLMKabuNewOrder.sResultText 参照 |
 */
sResultText: string;
/**
 * 警告コード
 * CLMKabuNewOrder.sWarningCode 参照 |
 */
sWarningCode: string;
/**
 * 警告テキスト
 * CLMKabuNewOrder.sWarningTexts 参照 |
 */
sWarningTexts: string;
/**
 * 銘柄コード
 * 要求設定値 |
 */
sIssueCode: string;
/**
 * 更新日時
 * YYYYMMDDHHMM |
 */
sSummaryUpdate: string;
/**
 * 売付可能株数(一般)
 * 0～9999999999999 |
 */
sZanKabuSuryouUriKanouIppan: string;
/**
 * 売付可能株数(特定)
 * 0～9999999999999 |
 */
sZanKabuSuryouUriKanouTokutei: string;
/**
 * 売付可能株数(NISA)
 * 0～9999999999999 |
 */
sZanKabuSuryouUriKanouNisa: string;
/**
 * 売付可能株数(N成長)
 * 0～9999999999999 |
 */
sZanKabuSuryouUriKanouNseityou: string;
}

export interface CLMOrderList {
/**
 * 機能ＩＤ
 * CLMOrderList |
 */
sCLMID: string;
/**
 * 結果コード
 * CLMKabuNewOrder.sResultCode 参照 |
 */
sResultCode: string;
/**
 * 結果テキスト
 * CLMKabuNewOrder.sResultText 参照 |
 */
sResultText: string;
/**
 * 警告コード
 * CLMKabuNewOrder.sWarningCode 参照 |
 */
sWarningCode: string;
/**
 * 警告テキスト
 * CLMKabuNewOrder.sWarningTexts 参照 |
 */
sWarningTexts: string;
/**
 * 銘柄コード
 * 要求設定値 |
 */
sIssueCode: string;
/**
 * 注文執行予定日
 * 要求設定値 |
 */
sSikkouDay: string;
/**
 * 注文照会状態
 * 要求設定値 |
 */
sOrderSyoukaiStatus: string;
/**
 * 注文リスト
 * 以下項目を配列で応答、情報が無い場合は"" |
 */
aOrderList: {
/**
 * 警告コード
 * CLMKabuNewOrder.sWarningCode 参照 |
 */
sOrderWarningCode: string;
/**
 * 警告テキスト
 * CLMKabuNewOrder.sWarningTexts 参照 |
 */
sOrderWarningText: string;
/**
 * 注文番号
 * CLMKabuNewOrder.sOrderNumber 参照 |
 */
sOrderOrderNumber: string;
/**
 * 銘柄コード
 * CLMKabuNewOrder.sIssueCode 参照 |
 */
sOrderIssueCode: string;
/**
 * 市場
 * CLMKabuNewOrder.SizyouC 参照 |
 */
sOrderSizyouC: string;
/**
 * 譲渡益課税区分
 * CLMKabuNewOrder.sZyoutoekiKazeiC 参照 |
 */
sOrderZyoutoekiKazeiC: string;
/**
 * 現金信用区分
 * CLMKabuNewOrder.sGenkinShinyouKubun 参照 |
 */
sGenkinSinyouKubun: string;
/**
 * 弁済区分
 * 00：なし<br>26：制度信用6ヶ月<br>29：制度信用無期限<br>36：一般信用6ヶ月<br>39：一般信用無期限<br> |
 */
sOrderBensaiKubun: string;
/**
 * 売買区分
 * CLMKabuNewOrder.sBaibaiKubun 参照 |
 */
sOrderBaibaiKubun: string;
/**
 * 注文株数
 * 0～9999999999999 |
 */
sOrderOrderSuryou: string;
/**
 * 有効株数
 * Ｎ≦CLMKabuNewOrder.sOrderSuryou |
 */
sOrderCurrentSuryou: string;
/**
 * 注文単価
 * 0.0000～999999999.9999 |
 */
sOrderOrderPrice: string;
/**
 * 執行条件
 * CLMKabuNewOrder.sCondition 参照 |
 */
sOrderCondition: string;
/**
 * 注文値段区分
 * " "：未使用<br>1：成行<br>2：指値<br>3：親注文より高い<br>4：親注文より低い<br> |
 */
sOrderOrderPriceKubun: string;
/**
 * 逆指値注文種別
 * CLMKabuNewOrder.sGyakusasiOrderType 参照 |
 */
sOrderGyakusasiOrderType: string;
/**
 * 逆指値条件
 * 0.0000～999999999.9999 |
 */
sOrderGyakusasiZyouken: string;
/**
 * 逆指値値段区分
 * " "：未使用<br>0：成行<br>1：指値<br> |
 */
sOrderGyakusasiKubun: string;
/**
 * 逆指値値段
 * 0.0000～999999999.9999 |
 */
sOrderGyakusasiPrice: string;
/**
 * トリガータイプ
 * 0：未トリガー（初期値）<br>トリガー発火後は以下に遷移。<br>1：自動<br>2：手動発注<br>3：手動失効<br> |
 */
sOrderTriggerType: string;
/**
 * 建日種類
 * 信用返済時に指定する返済建玉順序種類指定<br>" "：指定なし<br>1：個別指定<br>2：建日順<br>3：単価益順<br>4：単価損順<br> |
 */
sOrderTatebiType: string;
/**
 * リバース増減値
 * 未使用 |
 */
sOrderZougen: string;
/**
 * 成立株数
 * 0～9999999999999 |
 */
sOrderYakuzyouSuryo: string;
/**
 * 成立単価
 * 0.0000～999999999.9999 |
 */
sOrderYakuzyouPrice: string;
/**
 * 内出来区分
 * " "：約定分割以外<br>2：約定分割<br> |
 */
sOrderUtidekiKbn: string;
/**
 * 執行日
 * YYYYMMDD |
 */
sOrderSikkouDay: string;
/**
 * 状態コード
 * \[通常注文\]の状態<br>0：受付未済<br>1：未約定<br>2：受付エラー<br>3：訂正中<br>4：訂正完了<br>5：訂正失敗<br>6：取消中<br>7：取消完了<br>8：取消失敗<br>9：一部約定<br>10：全部約定<br>11：一部失効<br>12：全部失効<br>13：発注待ち<br>14：無効<br>15：切替注文<br>16：切替完了<br>17：切替注文失敗<br>19：繰越失効<br>20：一部障害処理<br>21：障害処理<br>\[逆指値注文\]、\[通常+逆指値注文\]の状態<br>15：逆指注文(切替中)<br>16：逆指注文(未約定)<br>17：逆指注文(失敗)<br>50：発注中<br> |
 */
sOrderStatusCode: string;
/**
 * 状態名称
 * 状態コードの名称 |
 */
sOrderStatus: string;
/**
 * 約定ステータス
 * 0：未約定<br>1：一部約定<br>2：全部約定<br>3：約定中<br> |
 */
sOrderYakuzyouStatus: string;
/**
 * 注文日付
 * YYYYMMDDHHMMSS<br>00000000000000<br> |
 */
sOrderOrderDateTime: string;
/**
 * 有効期限
 * YYYYMMDD<br>00000000<br> |
 */
sOrderOrderExpireDay: string;
/**
 * 繰越注文フラグ
 * 0：当日注文<br>1：繰越注文<br>2：無効<br> |
 */
sOrderKurikosiOrderFlg: string;
/**
 * 訂正取消可否フラグ
 * 0：可(取消、訂正)<br>1：否<br>2：一部可(取消のみ)<br> |
 */
sOrderCorrectCancelKahiFlg: string;
/**
 * 概算代金
 * \-999999999999999～9999999999999999 |
 */
sGaisanDaikin: string;
}[];
}

export interface CLMOrderListDetail {
/**
 * 機能ＩＤ
 * CLMOrderListDetail |
 */
sCLMID: string;
/**
 * 結果コード
 * CLMKabuNewOrder.sResultCode 参照 |
 */
sResultCode: string;
/**
 * 結果テキスト
 * CLMKabuNewOrder.sResultText 参照 |
 */
sResultText: string;
/**
 * 警告コード
 * CLMKabuNewOrder.sWarningCode 参照 |
 */
sWarningCode: string;
/**
 * 警告テキスト
 * CLMKabuNewOrder.sWarningTexts 参照 |
 */
sWarningTexts: string;
/**
 * 注文番号
 * CLMKabuNewOrder.sOrderNumber 参照 |
 */
sOrderNumber: string;
/**
 * 営業日
 * CLMKabuNewOrder.sEigyouDay 参照 |
 */
sEigyouDay: string;
/**
 * 銘柄コード
 * CLMKabuNewOrder.sIssueCode 参照 |
 */
sIssueCode: string;
/**
 * 市場
 * CLMKabuNewOrder.sSizyouC 参照 |
 */
sOrderSizyouC: string;
/**
 * 売買区分
 * CLMKabuNewOrder.sBaibaiKubun 参照 |
 */
sOrderBaibaiKubun: string;
/**
 * 現金信用区分
 * CLMKabuNewOrder.sGenkinShinyouKubun 参照 |
 */
sGenkinSinyouKubun: string;
/**
 * 弁済区分
 * CLMOrderList.sOrderBensaiKubun 参照 |
 */
sOrderBensaiKubun: string;
/**
 * 執行条件
 * CLMKabuNewOrder.sCondition 参照 |
 */
sOrderCondition: string;
/**
 * 注文値段区分
 * CLMOrderList.sOrderOrderPriceKubun 参照 |
 */
sOrderOrderPriceKubun: string;
/**
 * 注文単価
 * CLMOrderList.sOrderOrderPrice 参照 |
 */
sOrderOrderPrice: string;
/**
 * 注文株数
 * CLMOrderList.sOrderOrderSuryou 参照 |
 */
sOrderOrderSuryou: string;
/**
 * 有効株数
 * CLMOrderList.sOrderCurrentSuryou 参照 |
 */
sOrderCurrentSuryou: string;
/**
 * 状態コード
 * CLMOrderList.sOrderStatusCode 参照 |
 */
sOrderStatusCode: string;
/**
 * 状態名称
 * CLMOrderList.sOrderStatus 参照 |
 */
sOrderStatus: string;
/**
 * 注文日付
 * CLMOrderList.sOrderOrderDateTime 参照 |
 */
sOrderOrderDateTime: string;
/**
 * 有効期限
 * CLMOrderList.sOrderOrderExpireDay 参照 |
 */
sOrderOrderExpireDay: string;
/**
 * チャネル
 * 1：標準Ｗｅｂ（PC）<br>2：コールセンター（CC2）<br>3：コールセンター（CC3）<br>4：コールセンター（CC4）<br>5：モバイル（MBL）<br>6：リッチ（RCA）<br>7：スマホ・タブレット（SMT）<br>8：iPadアプリ（IPA）<br>B：BRiSK NEXT（BRiSK）<br>E：リッチ（RCH）<br>F：ｅ支店・ＡＰＩ（API）<br> |
 */
sChannel: string;
/**
 * 現物口座区分
 * CLMOrderList.sOrderZyoutoekiKazeiC 参照 |
 */
sGenbutuZyoutoekiKazeiC: string;
/**
 * 建玉口座区分
 * 1：特定<br>3：一般<br> |
 */
sSinyouZyoutoekiKazeiC: string;
/**
 * 逆指値注文種別
 * 0：通常<br>1：逆指値<br>2：通常＋逆指値<br> |
 */
sGyakusasiOrderType: string;
/**
 * 逆指値条件
 * 0.0000～999999999.9999 |
 */
sGyakusasiZyouken: string;
/**
 * 逆指値値段区分
 * CLMOrderList.sOrderGyakusasiKubun 参照 |
 */
sGyakusasiKubun: string;
/**
 * 逆指値値段
 * 0.0000～999999999.9999 |
 */
sGyakusasiPrice: string;
/**
 * トリガータイプ
 * CLMOrderList.sOrderTriggerType 参照 |
 */
sTriggerType: string;
/**
 * トリガー日時
 * YYYYMMDDHHMMSS<br>00000000000000<br> |
 */
sTriggerTime: string;
/**
 * 受渡日
 * YYYYMMDD<br>00000000<br> |
 */
sUkewatasiDay: string;
/**
 * 約定単価
 * 0.0000～999999999.9999 |
 */
sYakuzyouPrice: string;
/**
 * 約定株数
 * 0～9999999999999 |
 */
sYakuzyouSuryou: string;
/**
 * 売買代金
 * 0～9999999999999999 |
 */
sBaiBaiDaikin: string;
/**
 * 内出来区分
 * CLMOrderList.sOrderUtidekiKbn 参照 |
 */
sUtidekiKubun: string;
/**
 * 概算代金
 * 0～9999999999999999 |
 */
sGaisanDaikin: string;
/**
 * 手数料
 * 0～9999999999999999 |
 */
sBaiBaiTesuryo: string;
/**
 * 消費税
 * 0～9999999999999999 |
 */
sShouhizei: string;
/**
 * 建日種類
 * CLMOrderList.sOrderTatebiType 参照 |
 */
sTatebiType: string;
/**
 * 取引所エラー等理由コード
 * ""：正常<br>上記以外は[マスタ情報ダウンロード](#CLMEventDownload)<br>取引所エラー等理由コード（CLMOrderErrReason）参照<br> |
 */
sSizyouErrorCode: string;
/**
 * リバース増減値
 * 未使用 |
 */
sZougen: string;
/**
 * 取引所受付／エラー時刻
 * YYYYMMDDHHMMSS<br>00000000000000<br>※「通常＋逆指値」の場合は、最初の通常注文の市場注文受付時刻をセット<br> |
 */
sOrderAcceptTime: string;
/**
 * 注文失効日付
 * YYYYMMDD |
 */
sOrderExpireDayLimit: string;
/**
 * 約定失効リスト
 * 以下項目を配列で応答、情報が無い場合は"" |
 */
aYakuzyouSikkouList: {
/**
 * 警告コード
 * CLMKabuNewOrder.sWarningCode 参照 |
 */
sYakuzyouWarningCode: string;
/**
 * 警告テキスト
 * CLMKabuNewOrder.sWarningTexts 参照 |
 */
sYakuzyouWarningText: string;
/**
 * 約定数量
 * 0～9999999999999 |
 */
sYakuzyouSuryou: string;
/**
 * 約定価格
 * 0.0000～999999999.9999 |
 */
sYakuzyouPrice: string;
/**
 * 約定日時
 * YYYYMMDDHHMMSS<br>00000000000000<br> |
 */
sYakuzyouDate: string;
/**
 * 決済注文建株指定リスト
 * 以下項目を配列で応答、情報が無い場合は"" |
 */
aKessaiOrderTategyokuList: string;
/**
 * 警告コード
 * CLMKabuNewOrder.sWarningCode 参照 |
 */
sKessaiWarningCode: string;
/**
 * 警告テキスト
 * CLMKabuNewOrder.sWarningTexts 参照 |
 */
sKessaiWarningText: string;
/**
 * 順位
 * 0～999999999 |
 */
sKessaiTatebiZyuni: string;
/**
 * 建日
 * YYYYMMDD<br>00000000<br> |
 */
sKessaiTategyokuDay: string;
/**
 * 建単価
 * 0.0000～999999999.9999 |
 */
sKessaiTategyokuPrice: string;
/**
 * 返済注文株数
 * 0～9999999999999 |
 */
sKessaiOrderSuryo: string;
/**
 * 約定株数
 * 0～9999999999999 |
 */
sKessaiYakuzyouSuryo: string;
/**
 * 約定単価
 * 0.0000～999999999.9999 |
 */
sKessaiYakuzyouPrice: string;
/**
 * 建手数料
 * 0～9999999999999999 |
 */
sKessaiTateTesuryou: string;
/**
 * 順日歩
 * 0～9999999999999999 |
 */
sKessaiZyunHibu: string;
/**
 * 逆日歩
 * 0～9999999999999999 |
 */
sKessaiGyakuhibu: string;
/**
 * 書換料
 * 0～9999999999999999 |
 */
sKessaiKakikaeryou: string;
/**
 * 管理費
 * 0～9999999999999999 |
 */
sKessaiKanrihi: string;
/**
 * 貸株料
 * 0～9999999999999999 |
 */
sKessaiKasikaburyou: string;
/**
 * その他
 * 0～9999999999999999 |
 */
sKessaiSonota: string;
/**
 * 決済損益/受渡代金
 * \-999999999999999～9999999999999999 |
 */
sKessaiSoneki: string;
}[];
}

export interface CLMZanKaiSummary {
/**
 * 機能ＩＤ
 * CLMZanKaiSummary |
 */
sCLMID: string;
/**
 * 結果コード
 * CLMKabuNewOrder.sResultCode 参照 |
 */
sResultCode: string;
/**
 * 結果テキスト
 * CLMKabuNewOrder.sResultText 参照 |
 */
sResultText: string;
/**
 * 警告コード
 * CLMKabuNewOrder.sWarningCode 参照 |
 */
sWarningCode: string;
/**
 * 警告テキスト
 * CLMKabuNewOrder.sWarningTexts 参照 |
 */
sWarningTexts: string;
/**
 * 銘柄コード
 * 要求設定値 |
 */
sIssueCode: string;
/**
 * 更新日時
 * YYYYMMDDHHMM |
 */
sUpdateDate: string;
/**
 * 追証発生フラグ
 * 1:追証　発生（追証発生状況詳細．ＯＸＯＸを設定）<br>0:追証未発生（追証発生状況詳細．ＯＸＯＸ未設定）<br> |
 */
sOisyouHasseiFlg: string;
/**
 * 追証発生状況詳細.計算日
 * YYYYMMDD |
 */
sOhzsKeisanDay: string;
/**
 * 追証発生状況詳細.現金保証金
 * 0～9999999999999999 |
 */
sOhzsGenkinHosyoukin: string;
/**
 * 追証発生状況詳細.代用証券評価額
 * 0～9999999999999999 |
 */
sOhzsDaiyouHyoukagaku: string;
/**
 * 追証発生状況詳細.差入保証金
 * 0～9999999999999999 |
 */
sOhzsSasiireHosyoukin: string;
/**
 * 追証発生状況詳細.評価損益
 * 0～9999999999999999 |
 */
sOhzsHyoukaSoneki: string;
/**
 * 追証発生状況詳細.諸経費
 * 0～9999999999999999 |
 */
sOhzsSyokeihi: string;
/**
 * 追証発生状況詳細.未受渡決済損
 * 0～9999999999999999 |
 */
sOhzsMiukeKessaiSon: string;
/**
 * 追証発生状況詳細.未受渡決済益
 * 0～9999999999999999 |
 */
sOhzsMiukeKessaiEki: string;
/**
 * 追証発生状況詳細.受入保証金
 * 0～9999999999999999 |
 */
sOhzsUkeireHosyoukin: string;
/**
 * 追証発生状況詳細.建株代金
 * 0～9999999999999999 |
 */
sOhzsTatekabuDaikin: string;
/**
 * 追証発生状況詳細.委託保証金率(%)
 * 0～9999999999999 |
 */
sOhzsItakuHosyoukinRitu: string;
/**
 * 立替金発生フラグ
 * 1:立替金　発生（立替金発生状況．ＯＸＯＸを設定）<br>0:立替金未発生（立替金発生状況．ＯＸＯＸ未設定）<br> |
 */
sTatekaekinHasseiFlg: string;
/**
 * 立替金発生状況.入金期限
 * YYYYMMDD |
 */
sThzNyukinKigenDay: string;
/**
 * 立替金発生状況.精算額
 * 0～9999999999999999 |
 */
sThzSeisangaku: string;
/**
 * 立替金発生状況.日計り拘束金
 * 0～9999999999999999 |
 */
sThzHibakariKousokukin: string;
/**
 * 立替金発生状況.振替額
 * 0～9999999999999999 |
 */
sThzHurikaegaku: string;
/**
 * 立替金発生状況.必要入金額
 * 0～9999999999999999 |
 */
sThzHituyouNyukingaku: string;
/**
 * 立替金発生状況.確定フラグ
 * 1:入金請求管理.計算日＜営業日<br>0:上記外<br> |
 */
sThzKakuteiFlg: string;
/**
 * 株式現物買付可能額
 * 0～9999999999999999 |
 */
sGenbutuKabuKaituke: string;
/**
 * 信用新規建可能額
 * 0～9999999999999999 |
 */
sSinyouSinkidate: string;
/**
 * 信用現引可能額
 * 0～9999999999999999 |
 */
sSinyouGenbiki: string;
/**
 * 委託保証金率(%)
 * 0～9999999999.99 |
 */
sHosyouKinritu: string;
/**
 * NISA成長投資可能額
 * 0～9999999999999999 |
 */
sNseityouTousiKanougaku: string;
/**
 * 投信買付可能額
 * 0～9999999999999999 |
 */
sTousinKaituke: string;
/**
 * MMF・中国F買付
 * 0～9999999999999999 |
 */
sRuitouKaituke: string;
/**
 * IPO購入可能額
 * 0～9999999999999999 |
 */
sIPOKounyu: string;
/**
 * 出金可能額
 * 0～9999999999999999 |
 */
sSyukkin: string;
/**
 * 不足額(入金請求額）
 * 0～9999999999999999 |
 */
sFusokugaku: string;
/**
 * 先物買建
 * 0～9999999999999 |
 */
sLargeKaidateYoryoku: string;
/**
 * OPプット売建(ミニ)
 * 0～9999999999999 |
 */
sMiniKaidateYoryoku: string;
/**
 * 先物売建
 * 0～9999999999999 |
 */
sLargeUridateYoryoku: string;
/**
 * OPコール売建(ミニ)
 * 0～9999999999999 |
 */
sMiniUridateYoryoku: string;
/**
 * オプション新規買建
 * 0～9999999999999999 |
 */
sOpKaidateYoryokyu: string;
/**
 * 証拠金不足額（本日請求額）
 * 0～9999999999999999 |
 */
sSyoukokinFusokugaku: string;
/**
 * 現物売買代金
 * 0～9999999999999999 |
 */
sGenbutuBaibaiDaikin: string;
/**
 * 現物注文件数
 * 0～9999999999999 |
 */
sGenbutuOrderCount: string;
/**
 * 現物約定件数
 * 0～9999999999999 |
 */
sGenbutuYakuzyouCount: string;
/**
 * 信用売買代金
 * 0～9999999999999999 |
 */
sSinyouBaibaiDaikin: string;
/**
 * 信用注文件数
 * 0～9999999999999 |
 */
sSinyouOrderCount: string;
/**
 * 信用約定件数
 * 0～9999999999999 |
 */
sSinyouYakuzyouCount: string;
/**
 * 先物売買代金
 * 0～9999999999999999 |
 */
sSakiBaibaiDaikin: string;
/**
 * 先物注文件数
 * 0～9999999999999 |
 */
sSakiOrderCount: string;
/**
 * 先物約定件数
 * 0～9999999999999 |
 */
sSakiYakuzyouCount: string;
/**
 * オプション売買代金
 * 0～9999999999999999 |
 */
sOpBaibaiDaikin: string;
/**
 * オプション注文件数
 * 0～9999999999999 |
 */
sOpOrderCount: string;
/**
 * オプション約定件数
 * 0～9999999999999 |
 */
sOpYakuzyouCount: string;
/**
 * 非課税口座リスト
 * 以下レコードを配列で設定 |
 */
aHikazeiKouzaList: {
/**
 * 適用年（対象年）
 * YYYY、非課税適用年度（今年か翌年） |
 */
sHikazeiTekiyouYear: string;
/**
 * 成長投資可能額
 * 0～999999999999999 |
 */
sSeityouTousiKanougaku: string;
/**
 * 追証発生状況リスト
 * 以下項目を配列で応答、情報が無い場合は"" |
 */
aOisyouHasseiZyoukyouList: string;
/**
 * 発生日
 * YYYYMMDD |
 */
sOhzHasseiDay: string;
/**
 * 保証金率(%)
 * 0～9999999999999999 |
 */
sOhzHosyoukinRitu: string;
/**
 * 入金期限
 * YYYYMMDDHHMM |
 */
sOhzNyukinKigenDay: string;
/**
 * 追証金額
 * 0～9999999999999999 |
 */
sOhzOisyouKingaku: string;
/**
 * 確定フラグ
 * 1:入金請求管理.計算日＜営業日<br>0:上記外<br> |
 */
sOhzKakuteiFlg: string;
/**
 * 保証金増減
 * 0～9999999999999999 |
 */
sOhzHosyoukinZougen: string;
/**
 * 入金
 * 0～9999999999999999 |
 */
sOhzNyukin: string;
/**
 * 建玉決済
 * 0～9999999999999999 |
 */
sOhzTategyokuKessai: string;
/**
 * 決済損入金
 * 0～9999999999999999 |
 */
sOhzKessaisonNyukin: string;
/**
 * 未解消金額
 * 0～9999999999999999 |
 */
sOhzMikaisyouKingaku: string;
/**
 * 未解消金額フラグ
 * 未使用 |
 */
sOhzMikaisyouKingakuFlg: string;
/**
 * 保証金請求発生状況リスト
 * 以下項目を配列で応答、情報が無い場合は"" |
 */
aHosyoukinSeikyuZyoukyouList: string;
/**
 * 入金期限
 * 0<br>YYYYMMDDHHMM<br> |
 */
sHshzNyukinKigenDay: string;
/**
 * 保証金発生日
 * 0<br>YYYYMMDDHHMM<br> |
 */
sHshzHosyoukinHasseiDay: string;
/**
 * 保証金
 * 0～9999999999999999 |
 */
sHshzHosyoukin: string;
/**
 * 現金保証金発生日
 * 0<br>YYYYMMDDHHMM<br> |
 */
sHshzGenkinHosyoukinHasseiDay: string;
/**
 * 現金保証金
 * 0～9999999999999999 |
 */
sHshzGenkinHosyoukin: string;
}[];
}

export interface CLMZanKaiKanougakuSuii {
/**
 * 機能ＩＤ
 * CLMZanKaiKanougakuSuii |
 */
sCLMID: string;
/**
 * 結果コード
 * CLMKabuNewOrder.sResultCode 参照 |
 */
sResultCode: string;
/**
 * 結果テキスト
 * CLMKabuNewOrder.sResultText 参照 |
 */
sResultText: string;
/**
 * 警告コード
 * CLMKabuNewOrder.sWarningCode 参照 |
 */
sWarningCode: string;
/**
 * 警告テキスト
 * CLMKabuNewOrder.sWarningTexts 参照 |
 */
sWarningTexts: string;
/**
 * 銘柄コード
 * 要求設定値 |
 */
sIssueCode: string;
/**
 * 更新日時
 * YYYYMMDDHHMM |
 */
sUpdateDate: string;
/**
 * 値洗い区分
 * 0:値洗い停止<br>1:値洗い中<br>2:値洗い終了<br> |
 */
sNearaiKubun: string;
/**
 * 可能額推移リスト
 * 以下項目を配列で応答、情報が無い場合は""<br>\[0\]:当日営業日<br>\[1\]:２営業日<br>\[2\]:３営業日<br>\[3\]:４営業日<br>\[4\]:５営業日<br>\[5\]:６営業日<br> |
 */
aKanougakuSuiiList: {
/**
 * 日付
 * YYYYMMDD |
 */
sHituke: string;
/**
 * 預り金
 * 0～9999999999999999 |
 */
sAzukariKin: string;
/**
 * 発注済み注文充当金
 * 0～9999999999999999 |
 */
sHattyuZyutoukin: string;
/**
 * 日計り拘束金
 * 0～9999999999999999 |
 */
sHibakariKousokukin: string;
/**
 * その他拘束金
 * 0～9999999999999999 |
 */
sSonotaKousokukin: string;
/**
 * 現金保証金
 * \-999999999999999～9999999999999999 |
 */
sGenkinHosyoukin: string;
/**
 * 代用証券評価額
 * 0～9999999999999999 |
 */
sDaiyouHyoukagaku: string;
/**
 * 差入保証金
 * 0～9999999999999999 |
 */
sSasiireHosyoukin: string;
/**
 * 信用建株 評価損
 * 0～9999999999999999 |
 */
sSinyouTateHyoukaSon: string;
/**
 * 信用建株 評価益
 * 0～9999999999999999 |
 */
sSinyouTateHyoukaEki: string;
/**
 * 信用建株 諸経費
 * 0～9999999999999999 |
 */
sSinyouTadeSyoukeihi: string;
/**
 * 信用建株 未受渡決済損
 * 0～9999999999999999 |
 */
sMiukewatasiKessaiSon: string;
/**
 * 信用建株 未受渡決済益
 * 0～9999999999999999 |
 */
sMiukewatasiKessaiEki: string;
/**
 * 受入保証金
 * \-999999999999999～9999999999999999 |
 */
sUkeireHosyoukin: string;
/**
 * 未決済建株代金
 * 0～9999999999999999 |
 */
sMikessaiTateDaikin: string;
/**
 * 現引/現渡建株代金
 * 0～9999999999999999 |
 */
sGenbikiWatasiTateDaikin: string;
/**
 * 必要保証金
 * 0～9999999999999999 |
 */
sHituyouHosyoukin: string;
/**
 * 必要現金保証金
 * 0～9999999999999999 |
 */
sHituyouGenkinHosyoukin: string;
/**
 * 保証金余力
 * 0～9999999999999999 |
 */
sHosyoukinYoryoku: string;
/**
 * 現金保証金余力
 * 0～9999999999999999 |
 */
sGenkinHosyoukinYoryoku: string;
/**
 * 委託保証金率(%)
 * \-999999999.99～9999999999.99 |
 */
sItakuHosyoukinRitu: string;
/**
 * 保証金引出拘束金
 * 0～9999999999999999 |
 */
sHosyoukinHikidasiKousokukin: string;
/**
 * 保証金引出余力
 * 0～9999999999999999 |
 */
sHosyoukinHikidasiYoryoku: string;
/**
 * 追証必要保証金
 * 0～9999999999999999 |
 */
sOisyouHituyouHosyoukin: string;
/**
 * 追証余力
 * 0～9999999999999999 |
 */
sOisyouYoryoku: string;
/**
 * 追証/立替金/保証金不足額
 * 0～9999999999999999 |
 */
sFusokugaku: string;
/**
 * 現物株式買付可能額
 * \-999999999999999～9999999999999999 |
 */
sGenbutuKaitukeKanougaku: string;
/**
 * 信用新規建可能額
 * \-999999999999999～9999999999999999 |
 */
sSinyouSinkidateKanougaku: string;
/**
 * 信用現引可能額
 * \-999999999999999～9999999999999999 |
 */
sGenbikiKanougaku: string;
/**
 * 投信買付可能額、
 * \-999999999999999～9999999999999999 |
 */
sTousinKaitukeKanougaku: string;
/**
 * 出金可能額
 * \-999999999999999～9999999999999999 |
 */
sSyukkinKanougaku: string;
}[];
}

export interface CLMZanKaiGenbutuKaitukeSyousai {
/**
 * 機能ＩＤ
 * CLMZanKaiGenbutuKaitukeSyousai |
 */
sCLMID: string;
/**
 * 結果コード
 * CLMKabuNewOrder.sResultCode 参照 |
 */
sResultCode: string;
/**
 * 結果テキスト
 * CLMKabuNewOrder.sResultText 参照 |
 */
sResultText: string;
/**
 * 警告コード
 * CLMKabuNewOrder.sWarningCode 参照 |
 */
sWarningCode: string;
/**
 * 警告テキスト
 * CLMKabuNewOrder.sWarningTexts 参照 |
 */
sWarningTexts: string;
/**
 * 日付インデックス
 * 要求設定値 |
 */
sHitukeIndex: string;
/**
 * 指定日（日付）
 * YYYYMMDD |
 */
sHituke: string;
/**
 * 現金保証金
 * \-999999999999999～9999999999999999 |
 */
sGenkinHosyoukin: string;
/**
 * 保証金からの現物株式買付可能額
 * 0～9999999999999999 |
 */
sHosyoukinGenbutuKaitukeKanouga: string;
/**
 * 現物株式買付可能額
 * \-999999999999999～9999999999999999 |
 */
sGenbutuKaitukeKanougaku: string;
/**
 * 預り金
 * 0～9999999999999999 |
 */
sAzukariKin: string;
/**
 * 発注済み注文充当金
 * 0～9999999999999999 |
 */
sHattyuZyutoukin: string;
/**
 * 日計り拘束金
 * 0～9999999999999999 |
 */
sHibakariKousokukin: string;
/**
 * その他拘束金
 * 0～9999999999999999 |
 */
sSonotaKousokukin: string;
/**
 * 必要現金保証金
 * 0～9999999999999999 |
 */
sHituyouGenkinHosyoukin: string;
/**
 * 代用証券評価額
 * 0～9999999999999999 |
 */
sDaiyouHyoukagaku: string;
/**
 * 建株評価損益
 * \-999999999999999～9999999999999999 |
 */
sTatekabuHyoukaSoneki: string;
/**
 * 建株諸経費
 * 0～9999999999999999 |
 */
sTatekabuSyoukeihi: string;
/**
 * 未受渡建株決済損
 * 0～9999999999999999 |
 */
sMiukewatasiKessaiSon: string;
/**
 * 未受渡建株決済益
 * 0～9999999999999999 |
 */
sMiukewatasiKessaiEki: string;
/**
 * 受入保証金
 * \-999999999999999～9999999999999999 |
 */
sUkeireHosyoukin: string;
/**
 * 必要保証金
 * \-999999999999999～9999999999999999 |
 */
sHituyouHosyoukin: string;
/**
 * 保証金余力
 * \-999999999999999～9999999999999999 |
 */
sHosyoukinYoryoku: string;
}

export interface CLMZanKaiSinyouSinkidateSyousai {
/**
 * 機能ＩＤ
 * CLMZanKaiSinyouSinkidateSyousai |
 */
sCLMID: string;
/**
 * 結果コード
 * CLMKabuNewOrder.sResultCode 参照 |
 */
sResultCode: string;
/**
 * 結果テキスト
 * CLMKabuNewOrder.sResultText 参照 |
 */
sResultText: string;
/**
 * 警告コード
 * CLMKabuNewOrder.sWarningCode 参照 |
 */
sWarningCode: string;
/**
 * 警告テキスト
 * CLMKabuNewOrder.sWarningTexts 参照 |
 */
sWarningTexts: string;
/**
 * 日付インデックス
 * 要求設定値 |
 */
sHitukeIndex: string;
/**
 * 指定日（日付）
 * YYYYMMDD |
 */
sHituke: string;
/**
 * 受入保証金
 * \-999999999999999～9999999999999999 |
 */
sUkeireHosyoukin: string;
/**
 * 必要保証金
 * \-999999999999999～9999999999999999 |
 */
sHituyouHosyoukin: string;
/**
 * 保証金余力
 * \-999999999999999～9999999999999999 |
 */
sHosyoukinYoryoku: string;
/**
 * 保証金徴収率(%)
 * 0～9999999999999 |
 */
sHosyoukinTyousyuRitu: string;
/**
 * 信用新規建可能額
 * \-999999999999999～9999999999999999 |
 */
sSinyouSinkidateKanougaku: string;
/**
 * 預り金
 * 0～9999999999999999 |
 */
sAzukariKin: string;
/**
 * 発注済み注文充当金
 * 0～9999999999999999 |
 */
sHattyuZyutoukin: string;
/**
 * その他拘束金
 * 0～9999999999999999 |
 */
sSonotaKousokukin: string;
/**
 * 現金保証金
 * \-999999999999999～9999999999999999 |
 */
sGenkinHosyoukin: string;
/**
 * 代用証券評価額
 * 0～9999999999999999 |
 */
sDaiyouHyoukagaku: string;
/**
 * 現物買発注分代用証券評価額
 * 0～9999999999999999 |
 */
sHattyuDaiyouHyoukagaku: string;
/**
 * 差入保証金
 * 0～9999999999999999 |
 */
sSasiireHosyoukin: string;
/**
 * 新規建手数料
 * 0～9999999999999999 |
 */
sSinkiTesuryou: string;
/**
 * 日歩・逆日歩・貸株料拘束金
 * 0～9999999999999999 |
 */
sHibuGyakuhibuKousokukin: string;
/**
 * 日歩・逆日歩収益
 * 0～9999999999999999 |
 */
sHibuGyakuhibuSyueki: string;
/**
 * その他未収費用
 * 0～9999999999999999 |
 */
sSonotaTateSyokeihi: string;
/**
 * 建株諸経費
 * 0～9999999999999999 |
 */
sSinyouTadeSyoukeihi: string;
/**
 * 建株評価損
 * 0～9999999999999999 |
 */
sSinyouTateHyoukaSon: string;
/**
 * 建株評価益
 * 0～9999999999999999 |
 */
sSinyouTateHyoukaEki: string;
/**
 * 建株評価損益
 * \-999999999999999～9999999999999999 |
 */
sTatekabuHyoukaSoneki: string;
/**
 * 未受渡建株決済損
 * 0～9999999999999999 |
 */
sMiukewatasiKessaiSon: string;
/**
 * 未受渡建株決済益
 * 0～9999999999999999 |
 */
sMiukewatasiKessaiEki: string;
/**
 * 最低必要保証金
 * 0～9999999999999999 |
 */
sSaiteiHituyouHosyoukin: string;
/**
 * 建株必要保証金
 * 0～9999999999999999 |
 */
sHosyoukin: string;
/**
 * 発注分必要保証金
 * 0～9999999999999999 |
 */
sHattyuHosyoukin: string;
/**
 * 現引/現渡必要保証金
 * 0～9999999999999999 |
 */
sGenbikiWatasiHosyoukin: string;
/**
 * 建株必要保証金（現金）
 * 0～9999999999999999 |
 */
sMikessaiGenkinHosyoukin: string;
/**
 * 発注分必要保証金（現金）
 * 0～9999999999999999 |
 */
sHattyuGenkinHosyoukin: string;
/**
 * 現引/現渡必要保証金（現金）
 * 0～9999999999999999 |
 */
sGenbwGenkinHosyoukin: string;
/**
 * 必要保証金（現金）
 * \-999999999999999～9999999999999999 |
 */
sHituyouGenkinHosyoukin: string;
/**
 * 保証金率(%)
 * 0～9999999999999 |
 */
sHosyoukinRitu: string;
/**
 * 保証金維持率(%)
 * 0～9999999999999 |
 */
sHosyoukinIziRitu: string;
/**
 * 保証金率・維持余力
 * \-999999999999999～9999999999999999 |
 */
sHosyoukinRituIziYoryoku: string;
/**
 * 保証金維持率・維持余力
 * \-999999999999999～9999999999999999 |
 */
sHosyoukinIzirituIziYoryoku: string;
/**
 * 建株代金
 * 0～9999999999999999 |
 */
sMikessaiTateDaikin: string;
/**
 * 発注分建株代金
 * 0～9999999999999999 |
 */
sHattyuTateDaikin: string;
/**
 * 現引/現渡建株代金
 * 0～9999999999999999 |
 */
sGenbikiWatasiTateDaikin: string;
/**
 * 委託保証金率(%)
 * 0～9999999999.99 |
 */
sItakuHosyoukinRitu: string;
/**
 * 本日決済損
 * 0～9999999999999999 |
 */
sTouzituKessaiSon: string;
/**
 * 本日決済益
 * 0～9999999999999999 |
 */
sTouzituKessaiEki: string;
/**
 * 本日決済損益合計
 * 0～9999999999999999 |
 */
sKessaiTotalToday: string;
/**
 * 本日決済建株の前日価格評価
 * 0～9999999999999999 |
 */
sTouzituKessaiZenHyouka: string;
/**
 * 指定日決済損
 * 0～9999999999999999 |
 */
sUkewatasiTategyokuSon: string;
/**
 * 指定日決済益
 * 0～9999999999999999 |
 */
sUkewatasiTategyokuEki: string;
/**
 * 指定日決済損益累計
 * 0～9999999999999999 |
 */
sKessaiTotalSiteibi: string;
}

export interface CLMZanRealHosyoukinRitu {}

export interface CLMMfdsGetMasterData {
/**
 * 機能ＩＤ
 * CLMMfdsGetMasterData |
 */
sCLMID: string;
/**
 * 対象機能ＩＤ
 * 該当情報を配列で返す |
 */
CLMIssueMstKabu: string;
/**
 * 対象項目
 * 値 |
 */
sIssueCode: string;
/**
 * 対象項目
 * 値 |
 */
sIssueName: string;
}

export interface CLMMfdsGetNewsHead {
    p_IS: string;
    p_REC_LIMT: string;
    sJsonOfmt: string;
/**
 * 機能ＩＤ
 * CLMMfdsGetNewsHead |
 */
sCLMID: string;
/**
 * レコード件数
 * 取得（検索条件に合致した全）レコード数<br>下記配列の件数ではない<br> |
 */
p_REC_MAX?: string;
/**
 * 取得リスト
 * 以下項目を配列で応答 |
 */
aCLMMfdsNewsHead?: {
/**
 * ニュースＩＤ
 * 情報（レコード）識別用ユニーク値 |
 */
p_ID: string;
/**
 * ニュース日付
 * YYYYMMDD<br>【注意１】参照<br> |
 */
p_DT: string;
/**
 * ニュース時刻
 * HHMMSS<br>【注意１】参照<br> |
 */
p_TM: string;
/**
 * ニュースカテゴリリスト
 * 複数設定時は「|」区切り<br>【注意２】参照<br> |
 */
p_CGL: string;
/**
 * ニュースジャンルリスト
 * 複数設定時は「|」区切り<br>【注意２】参照<br> |
 */
p_GNL: string;
/**
 * ニュース関連銘柄コードリスト
 * 複数設定時は「|」区切り<br> |
 */
p_ISL: string;
/**
 * ニュースヘッドライン（タイトル）
 * ShiftJIS 日本語コード文字列を BASE64 変換し設定<br>取得側で各デコード後利用する<br> |
 */
p_HDL: string;
}[];
}

export interface CLMMfdsGetNewsBody {
/**
 * 機能ＩＤ
 * CLMMfdsGetNewsBody |
 */
sCLMID: string;
/**
 * ニュースＩＤ
 * 要求設定値 |
 */
p_ID: string;
/**
 * 取得リスト
 * 以下項目を配列で応答 |  |
 */
aCLMMfdsNewsBody: {
/**
 * ニュースＩＤ
 * 情報（レコード）識別用ユニーク値 |
 */
p_ID: string;
/**
 * ニュース日付
 * YYYYMMDD<br>【注意１】参照<br> |
 */
p_DT: string;
/**
 * ニュース時刻
 * HHMMSS<br>【注意１】参照<br> |
 */
p_TM: string;
/**
 * ニュースカテゴリリスト
 * 複数設定時は「|」区切り<br>【注意２】参照<br> |
 */
p_CGL: string;
/**
 * ニュースジャンルリスト
 * 複数設定時は「|」区切り<br>【注意２】参照<br> |
 */
p_GNL: string;
/**
 * ニュース関連銘柄コードリスト
 * 複数設定時は「|」区切り<br> |
 */
p_ISL: string;
/**
 * ニュースヘッドライン（タイトル）
 * ShiftJIS 日本語コード文字列を BASE64 変換し設定<br>取得側で各デコード後利用する<br> |
 */
p_HDL: string;
/**
 * ニュースボディー（本文）
 * ShiftJIS 日本語コード文字列を BASE64 変換し設定<br>取得側で各デコード後利用する<br> |
 */
p_TX: string;
}[];
}

export interface CLMMfdsGetIssueDetail {
    sTargetIssueCode: string;
    sJsonOfmt: string;
/**
 * 機能ＩＤ
 * CLMMfdsGetIssueDetail |
 */
sCLMID: string;
/**
 * 取得リスト
 * 以下項目を配列で応答 |
 */
aCLMMfdsIssueDetail?: {
/**
 * 対象銘柄コード
 * 要求設定値 |
 */
sIssueCode: string;
/**
 * BPS（実績）／一株資産(実績最新・連結)
 * |
 */
pBPSB: string;
/**
 * 落日（本決算）／配当権利落日
 * YYYY/MM/DD |
 */
pCLOE: string;
/**
 * EPS（予想）／一株利益(予想・通期連結)
 * |
 */
pEPSF: string;
/**
 * 最終落日（決算期以外）
 * YYYY/MM/DD |
 */
pEXRD: string;
/**
 * 落日（中間決算）／中間配当権利落日
 * YYYY/MM/DD |
 */
pIDVE: string;
/**
 * ROE（予想）
 * |
 */
pROEL: string;
/**
 * PER（予想）／連結優先　PER
 * |
 */
pRPER: string;
/**
 * PBR（実績）／PBR(単純)
 * |
 */
pSPBR: string;
/**
 * 株式益回り（予想）／益回り(単純)
 * |
 */
pSPRO: string;
/**
 * 配当利回り（予想）／利回り(単純)
 * |
 */
pSYIE: string;
/**
 * 年初来高値：更新日
 * YYYY/MM/DD |
 */
pYHPD: string;
/**
 * 年初来高値
 * |
 */
pYHPR: string;
/**
 * 年初来安値：更新日
 * YYYY/MM/DD |
 */
pYLPD: string;
/**
 * 年初来安値
 * |
 */
pYLPR: string;
}[];
}

export interface CLMMfdsGetSyoukinZan {
/**
 * 機能ＩＤ
 * CLMMfdsGetSyoukinZan |
 */
sCLMID: string;
/**
 * 取得リスト
 * 以下項目を配列で応答 |
 */
aCLMMfdsSyoukinZan: {
/**
 * 対象銘柄コード
 * 要求設定値 |
 */
sIssueCode: string;
/**
 * 証金差引残前日比
 * |
 */
pSFC6: string;
/**
 * 証金更新日
 * YYYY/MM/DD |
 */
pSFD: string;
/**
 * 証金回転日数
 * |
 */
pSFD6: string;
/**
 * 証金融資残
 * |
 */
pSFF6: string;
/**
 * 証金融資前日比
 * |
 */
pSFG6: string;
/**
 * 速報確報ステータス
 * 1:速報<br>2:確報 |
 */
pSFKS: string;
/**
 * 証金融資･新規
 * |
 */
pSFL6: string;
/**
 * 証金差引残
 * |
 */
pSFN6: string;
/**
 * 証金融資･返済
 * |
 */
pSFP6: string;
/**
 * 貸借倍率
 * |
 */
pSFR6: string;
/**
 * 証金貸株残
 * |
 */
pSFS6: string;
/**
 * 証金貸株前日比
 * |
 */
pSSG6: string;
/**
 * 証金貸株･新規
 * |
 */
pSSL6: string;
/**
 * 証金貸株･返済
 * |
 */
pSSP6: string;
}[];
}

export interface CLMMfdsGetShinyouZan {
/**
 * 機能ＩＤ
 * CLMMfdsGetShinyouZan |
 */
sCLMID: string;
/**
 * 取得リスト
 * 以下項目を配列で応答 |
 */
aCLMMfdsShinyouZan: {
/**
 * 対象銘柄コード
 * 要求設定値 |
 */
sIssueCode: string;
/**
 * 信用残買残(一般)
 * |
 */
pMBB3: string;
/**
 * 信用残買残(制度)
 * |
 */
pMBB6: string;
/**
 * 信用残買残(合算)
 * |
 */
pMBBQ: string;
/**
 * 信用残売残前週比(一般)
 * |
 */
pMBC3: string;
/**
 * 信用残売残前週比(制度)
 * |
 */
pMBC6: string;
/**
 * 信用残売残前週比(合算)
 * |
 */
pMBCQ: string;
/**
 * 信用残日付
 * YYYY/MM/DD |
 */
pMBD: string;
/**
 * 信用残買残前週比(一般)
 * |
 */
pMBN3: string;
/**
 * 信用残買残前週比(制度)
 * |
 */
pMBN6: string;
/**
 * 信用残買残前週比(合算)
 * |
 */
pMBNQ: string;
/**
 * 信用倍率(一般)
 * |
 */
pMBR3: string;
/**
 * 信用倍率(制度)
 * |
 */
pMBR6: string;
/**
 * 信用倍率(合算)
 * |
 */
pMBRQ: string;
/**
 * 信用残売残(一般)
 * |
 */
pMBS3: string;
/**
 * 信用残売残(制度)
 * |
 */
pMBS6: string;
/**
 * 信用残売残(合算)
 * |
 */
pMBSQ: string;
}[];
}

export interface CLMMfdsGetHibuInfo {}

export interface CLMMfdsGetMarketPrice {
    sTargetIssueCode: string;
    sTargetColumn: string;
    sJsonOfmt: string;
/**
 * 機能ＩＤ
 * CLMMfdsGetMarketPrice |
 */
sCLMID: string;
/**
 * 取得リスト
 * 以下項目を配列で応答 |
 */
aCLMMfdsMarketPrice?: {
/**
 * 対象銘柄コード
 * 要求設定値 |
 */
sIssueCode: string;
/**
 * 対象情報コード
 * 値 |
 */
pDPP: string;
/**
 * 対象情報コード
 * 値 |
 */
pPRP: string;
/**
 * 対象情報コード
 * 値 |
 */
tDPPT: string;
}[];
}

export interface CLMMfdsGetMarketPriceHistory {
    sJsonOfmt: string;
/**
 * 機能ＩＤ
 * CLMMfdsGetMarketPriceHistory |
 */
sCLMID: string;
/**
 * 銘柄コード
 * 要求設定値 |
 */
sIssueCode: string;
/**
 * 市場
 * 要求設定値 |
 */
sSizyouC: string;
/**
 * 取得リスト
 * 以下項目を配列で応答 |
 */
aCLMMfdsGetMarketPriceHistory?: {
/**
 * 日付
 * YYYYMMDD |
 */
sDate: string;
/**
 * 始値
 * 該当値 |
 */
pDOP: string;
/**
 * 高値
 * 該当値 |
 */
pDHP: string;
/**
 * 安値
 * 該当値 |
 */
pDLP: string;
/**
 * 終値
 * 該当値 |
 */
pDPP: string;
/**
 * 出来高
 * 該当値 |
 */
pDV: string;
/**
 * 始値ｘ分割係数
 * 分割換算係数で計算した該当値 |
 */
pDOPxK: string;
/**
 * 高値ｘ分割係数
 * 分割換算係数で計算した該当値 |
 */
pDHPxK: string;
/**
 * 安値ｘ分割係数
 * 分割換算係数で計算した該当値 |
 */
pDLPxK: string;
/**
 * 終値ｘ分割係数
 * 分割換算係数で計算した該当値 |
 */
pDPPxK: string;
/**
 * 出来高÷分割係数
 * 分割換算係数で計算した該当値 |
 */
pDVxK: string;
/**
 * 分割前単位
 * 株式分割日のみ設定 |
 */
pSPUO: string;
/**
 * 分割後単位
 * 株式分割日のみ設定 |
 */
pSPUC: string;
/**
 * 分割換算係数
 * 分割換算係数＝分割前単位÷分割後単位<br>株式分割日のみ設定<br> |
 */
pSPUK: string;
}[];
}