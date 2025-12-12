マスタ機能（REQUEST I/F）

## マスタ情報ダウンロード

### 要求

```
{
 "sCLMID":"CLMEventDownload",
＊＊＊＊以下は任意指定項目＊＊＊＊
 "sTargetCLMID":"CLMIssueMstKabu,CLMDateZyouhou"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMEventDownload |
| sTargetCLMID | 対象機能ＩＤ | 取得したいマスタ情報の機能ＩＤをカンマ区切りで羅列する。<br>未指定「""」時は全マスタ情報。<br>対象機能ＩＤ：<br>・CLMSystemStatus<br>・CLMDateZyouhou<br>・CLMYobine<br>・CLMUnyouStatus<br>・CLMUnyouStatusKabu<br>・CLMUnyouStatusHasei<br>・CLMIssueMstKabu<br>・CLMIssueSizyouMstKabu<br>・CLMIssueSizyouKiseiKabu<br>・CLMIssueMstSak<br>・CLMIssueMstOp<br>・CLMIssueSizyouKiseiHasei<br>・CLMDaiyouKakeme<br>・CLMHosyoukinMst<br>・CLMOrderErrReason<br>・CLMEventDownloadComplete<br>例："CLMIssueMstKabu,CLMDateZyouhou"<br> |

【注意】  
　本要求送信後、各種マスタ情報レコードを配信する。  
　本要求は配信要求のため応答は返さない。  
  
　配信情報．機能ＩＤ CLMEventDownloadComplete までが  
　初期マスタダウンロードデータで  
　その後は変更情報が切断するまで配信される。  
  
　使用例の１つとして例えば株式銘柄マスタのみ取得したい場合、  
　sTargetCLMID に "CLMIssueMstKabu,CLMEventDownloadComplete" を指定し  
　CLMEventDownloadComplete を受信後切断すると株式銘柄マスタが取得できる。  
  
　配信項目中、区分値等の定義記載が無い項目値について  
　値が「」（空文字列）または「０」の場合、値が無い意味である。  

  

  
  

### システムステータス

```
{
 "sCLMID":"CLMSystemStatus",
 "sSystemStatusKey":"001",
 "sLoginKyokaKubun":"1",
 "sSystemStatus":"1",
 "sCreateTime":"",
 "sUpdateTime":"",
 "sUpdateNumber":"",
 "sDeleteFlag":"",
 "sDeleteTime":""
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMSystemStatus |
| sSystemStatusKey | システム状態ＫＥＹ | 001固定 |
| sLoginKyokaKubun | ログイン許可区分 | 0：不許可<br>1：許可<br>2：不許可(サービス時間外)<br>9：管理者のみ可(テスト中)<br> |
| sSystemStatus | システム状態 | 0：閉局<br>1：開局<br>2：一時停止<br> |
| sCreateTime | 作成時刻 |  |
| sUpdateTime | 更新時刻 |  |
| sUpdateNumber | 更新通番 |  |
| sDeleteFlag | 削除フラグ |  |
| sDeleteTime | 削除時刻 |  |

  
  

### 日付情報

```
{
 "sCLMID":"CLMDateZyouhou",
 "sDayKey":"001",
 "sMaeEigyouDay_1":"20231031",
 "sMaeEigyouDay_2":"20231030",
 "sMaeEigyouDay_3":"20231027",
 "sTheDay":"20231101",
 "sYokuEigyouDay_1":"20231102",
 "sYokuEigyouDay_2":"20231106",
 "sYokuEigyouDay_3":"20231107",
 "sYokuEigyouDay_4":"20231108",
 "sYokuEigyouDay_5":"20231109",
 "sYokuEigyouDay_6":"20231110",
 "sYokuEigyouDay_7":"20231113",
 "sYokuEigyouDay_8":"20231114",
 "sYokuEigyouDay_9":"20231115",
 "sYokuEigyouDay_10":"20231116",
 "sKabuUkewatasiDay":"20231106",
 "sKabuKariUkewatasiDay":"20231107",
 "sBondUkewatasiDay":"20231106"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMDateZyouhou |
| sDayKey | 日付ＫＥＹ | 001：当日基準<br>002：翌日基準（夕場）<br> |
| sMaeEigyouDay\_1 | １営業日前 | YYYYMMDD |
| sMaeEigyouDay\_2 | ２営業日前 | YYYYMMDD |  |
| sMaeEigyouDay\_3 | ３営業日前 | YYYYMMDD |
| sTheDay | 当日日付 | YYYYMMDD |
| sYokuEigyouDay\_1 | 翌１営業日 | YYYYMMDD |
| sYokuEigyouDay\_2 | 翌２営業日 | YYYYMMDD |
| sYokuEigyouDay\_3 | 翌３営業日 | YYYYMMDD |
| sYokuEigyouDay\_4 | 翌４営業日 | YYYYMMDD |
| sYokuEigyouDay\_5 | 翌５営業日 | YYYYMMDD |
| sYokuEigyouDay\_6 | 翌６営業日 | YYYYMMDD |
| sYokuEigyouDay\_7 | 翌７営業日 | YYYYMMDD |
| sYokuEigyouDay\_8 | 翌８営業日 | YYYYMMDD |
| sYokuEigyouDay\_9 | 翌９営業日 | YYYYMMDD |
| sYokuEigyouDay\_10 | 翌１０営業日 | YYYYMMDD |
| sKabuUkewatasiDay | 株式受渡日 | YYYYMMDD |
| sKabuKariUkewatasiDay | 株式仮決受渡日 | YYYYMMDD |
| sBondUkewatasiDay | 債券受渡日 | YYYYMMDD |

  
  

### 呼値

```
{
 "sCLMID":"CLMYobine",
 "sYobineTaniNumber":"101",
 "sTekiyouDay":"20140101",
 "sKizunPrice_1":"3000.000000",
 "sKizunPrice_2":"5000.000000",
 "sKizunPrice_3":"30000.000000",
 "sKizunPrice_4":"50000.000000",
 "sKizunPrice_5":"300000.000000",
 "sKizunPrice_6":"500000.000000",
 "sKizunPrice_7":"3000000.000000",
 "sKizunPrice_8":"5000000.000000",
 "sKizunPrice_9":"30000000.000000",
 "sKizunPrice_10":"50000000.000000",
 "sKizunPrice_11":"999999999.000000",
 "sKizunPrice_12":"0.000000",
 "sKizunPrice_13":"0.000000",
 "sKizunPrice_14":"0.000000",
 "sKizunPrice_15":"0.000000",
 "sKizunPrice_16":"0.000000",
 "sKizunPrice_17":"0.000000",
 "sKizunPrice_18":"0.000000",
 "sKizunPrice_19":"0.000000",
 "sKizunPrice_20":"0.000000",
 "sYobineTanka_1":"1.000000",
 "sYobineTanka_2":"5.000000",
 "sYobineTanka_3":"10.000000",
 "sYobineTanka_4":"50.000000",
 "sYobineTanka_5":"100.000000",
 "sYobineTanka_6":"500.000000",
 "sYobineTanka_7":"1000.000000",
 "sYobineTanka_8":"5000.000000",
 "sYobineTanka_9":"10000.000000",
 "sYobineTanka_10":"50000.000000",
 "sYobineTanka_11":"100000.000000",
 "sYobineTanka_12":"0.000000",
 "sYobineTanka_13":"0.000000",
 "sYobineTanka_14":"0.000000",
 "sYobineTanka_15":"0.000000",
 "sYobineTanka_16":"0.000000",
 "sYobineTanka_17":"0.000000",
 "sYobineTanka_18":"0.000000",
 "sYobineTanka_19":"0.000000",
 "sYobineTanka_20":"0.000000",
 "sDecimal_1":"0",
 "sDecimal_2":"0",
 "sDecimal_3":"0",
 "sDecimal_4":"0",
 "sDecimal_5":"0",
 "sDecimal_6":"0",
 "sDecimal_7":"0",
 "sDecimal_8":"0",
 "sDecimal_9":"0",
 "sDecimal_10":"0",
 "sDecimal_11":"0",
 "sDecimal_12":"0",
 "sDecimal_13":"0",
 "sDecimal_14":"0",
 "sDecimal_15":"0",
 "sDecimal_16":"0",
 "sDecimal_17":"0",
 "sDecimal_18":"0",
 "sDecimal_19":"0",
 "sDecimal_20":"0",
 "sCreateDate":"",
 "sUpdateDate":""
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMYobine |
| sYobineTaniNumber | 呼値の単位番号 | 101：株式1<br>102：株式2<br>103：株式3<br>201：債券1<br>318：日経225先物<br>319：日経225min先物<br>418：日経225OP<br> |
| sTekiyouDay | 適用日 | YYYYMMDD |
| sKizunPrice\_1 - sKizunPrice\_20 | 基準値段1～基準値段20 | 9.999999 |
| sYobineTanka\_1 - sYobineTanka\_20 | 呼値単価1～呼値単価20 | 9.999999 |
| sDecimal\_1 - sDecimal\_20 | 小数点桁数1～小数点桁数20 | 9 |
| sCreateDate | 作成日時 |  |
| sUpdateDate | 更新日時 |  |

  
  

### 運用ステータス別状態

```
{
 "sCLMID":"CLMUnyouStatus",
 "sSystemKouzaKubun":"102",
 "sUnyouCategory":"01",
 "sUnyouUnit":"0101",
 "sEigyouDayC":"0",
 "sUnyouStatus":"001",
 "sTaisyouGyoumu":"04",
 "sGyoumuZyoutai":"001",
 "sCreateTime":"",
 "sUpdateTime":"",
 "sUpdateNumber":"",
 "sDeleteFlag":"",
 "sDeleteTime":"",
 "sEventName":"",
 "sMeyasuTime":""
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMUnyouStatus |
| sSystemKouzaKubun | システム口座区分 | 102：ｅ支店 |
| sUnyouCategory | 運用カテゴリ | 01：株式<br>02：派生<br>03：派生証拠金<br>04：累投<br>05：投信<br>06：IPO<br>07：入金<br>08：出金<br>09：為替証拠金<br>10：有料情報サービス<br>11：マスタ更新<br>12：入金請求更新<br> |
| sUnyouUnit | 運用単位 | 0101：株式\_東証<br>0102：株式\_名証<br>0103：株式\_端株<br>0201：OSE\_日経225\_先物<br>0202：OSE\_日経225\_OP<br>0301：派生証拠金\_OSE<br>0401：累投\_MMF<br>0402：累投\_中国F<br>0500：投信\_全体<br>0600：IPO\_全体<br>0700：入金\_全体<br>0800：出金\_全体<br>0900：為替証拠金\_全体<br>1000：有料情報サービス\_全体<br>1100：マスタ更新\_全体<br>1200：入金請求監視\_全体<br> |
| sEigyouDayC | 営業日区分 | 0：営業日<br>1：非営業日<br>2：売買停止日<br> |
| sUnyouStatus | 運用ステータス | 各業務、市場等により値およびその意味が変化する<br>000（受付停止）～900（オンライン閉局）<br><br>(例)東証の株式注文における場合<br>'000':注文受付<br>'100':前場受付開始<br>'120':前場立会開始<br>'140':前場立会終了<br>'160':前場約定通知出力終了<br>'200':後場受付開始<br>'220':後場受付開始<br>'240':後場立会終了前<br>'260':後場立会終了<br>'280':後場約定通知出力終了<br>'300':株式閉局<br>'400':値洗い中<br>'500':翌日注文受付開始<br>'600':差分注文繰越中<br>'700':値洗い完了<br>'900':オンライン閉局<br> |
| sTaisyouGyoumu | 対象業務 | 01：評価単価<br>02：採用値幅<br>03：値洗い<br>04：注文（受付）<br>05：連続注文<br>06：申告<br>07：証券部応答<br>08：派生証拠金振替<br>09：オンライン入金<br>10：入金連絡（銀行振込）<br>11：現金入金（店頭入力）<br>12：現金から為替証拠金<br>13：為替証拠金から現金<br>14：照会<br>15：市場閉局<br>16：投信注文（14：30締め）<br>17：投信注文（15：00締め）<br>18：余力基準<br>19：購入辞退<br>20：市場トリガ\_約定出力<br>21：市場トリガ\_取引終了<br>22：市場時間帯<br>23：投信注文（14：00締め）<br> |
| sGyoumuZyoutai | 業務別状態 | 「対象業務」に応じた業務別状態<br>①対象業務=01(評価単価)or 02(採用値幅)の時<br>\[価格取得区分\]<br>0：時価<br>1：マスタ<br><br>②対象業務=03(値洗い)の時<br>\[値洗い処理区分\]<br>0：停止<br>1：開始<br>2：終了<br><br>③対象業務=15(市場閉局)の時<br>\[表示区分\]<br>0：非表示<br>1：表示<br><br>④対象業務=①～③以外の時<br>\[受付状態区分\]<br>000：停止<br>001：当日可<br>002：翌日可<br> |
| sCreateTime | 作成時刻 |  |
| sUpdateTime | 更新時刻 |  |
| sUpdateNumber | 更新通番 |  |
| sDeleteFlag | 削除フラグ |  |
| sDeleteTime | 削除時刻 |  |
| sEventName | イベント名 | 運用ステータスに対する名称<br>画面表示に使用<br>例:<br>　前場受付開始<br>　前場立会終了<br> |
| sMeyasuTime | 目安時刻 | 運用ステータスが遷移する目安の時刻 |

  
  

### 運用ステータス（株）

```
{
 "sCLMID":"CLMUnyouStatusKabu",
 "sSystemKouzaKubun":"102",
 "sZyouzyouSizyou":"00",
 "sUnyouCategory":"01",
 "sUnyouUnit":"0101",
 "sEigyouDayC":"0",
 "sUnyouStatus":"001",
 "sCreateTime":"",
 "sUpdateTime":"",
 "sUpdateNumber":"",
 "sDeleteFlag":"",
 "sDeleteTime":""
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMUnyouStatusKabu |
| sSystemKouzaKubun | システム口座区分 | 102：ｅ支店 |
| sZyouzyouSizyou | 上場市場 | 00：東証 |
| sUnyouCategory | 運用カテゴリ | CLMUnyouStatus 参照 |
| sUnyouUnit | 運用単位 | CLMUnyouStatus 参照 |
| sEigyouDayC | 営業日区分 | CLMUnyouStatus 参照 |
| sUnyouStatus | 運用ステータス | CLMUnyouStatus 参照 |
| sCreateTime | 作成時刻 |  |
| sUpdateTime | 更新時刻 |  |
| sUpdateNumber | 更新通番 |  |
| sDeleteFlag | 削除フラグ |  |
| sDeleteTime | 削除時刻 |  |

  
  

### 運用ステータス（派生）

```
{
 "sCLMID":"CLMUnyouStatusHasei",
 "sSystemKouzaKubun":"102",
 "sZyouzyouSizyou":"01",
 "sGensisanCode":"101",
 "sSyouhinType":"01",
 "sUnyouCategory":"01",
 "sUnyouUnit":"0101",
 "sEigyouDayC":"0",
 "sUnyouStatus":"001",
 "sCreateTime":"",
 "sUpdateTime":"",
 "sUpdateNumber":"",
 "sDeleteFlag":"",
 "sDeleteTime":""
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMUnyouStatusHasei |
| sSystemKouzaKubun | システム口座区分 | 102：ｅ支店 |
| sZyouzyouSizyou | 上場市場 | 01：東証 |
| sGensisanCode | 原資産コード | CLMIssueMstSak 参照 |
| sSyouhinType | 商品種別 | 03：先物<br>04：ＯＰ<br> |
| sUnyouCategory | 運用カテゴリ | CLMUnyouStatus 参照 |
| sUnyouUnit | 運用単位 | CLMUnyouStatus 参照 |
| sEigyouDayC | 営業日区分 | CLMUnyouStatus 参照 |
| sUnyouStatus | 運用ステータス | CLMUnyouStatus 参照 |
| sCreateTime | 作成時刻 |  |
| sUpdateTime | 更新時刻 |  |
| sUpdateNumber | 更新通番 |  |
| sDeleteFlag | 削除フラグ |  |
| sDeleteTime | 削除時刻 |  |

  
  

### 株式銘柄マスタ

```
{
 "sCLMID":"CLMIssueMstKabu",
 "sIssueCode":"1301",
 "sIssueName":"極 洋",
 "sIssueNameRyaku":"極洋",
 "sIssueNameKana":"キヨクヨウ",
 "sIssueNameEizi":"KYOKUYO",
 "sTokuteiF":"1",
 "sHikazeiC":"1",
 "sZyouzyouHakkouKabusu":"10928283",
 "sKenriotiFlag":"0",
 "sKenritukiSaisyuDay":"20160927",
 "sZyouzyouNyusatuC":"",
 "sNyusatuKaizyoDay":"00000000",
 "sNyusatuDay":"00000000",
 "sBaibaiTani":"100",
 "sBaibaiTaniYoku":"100",
 "sBaibaiTeisiC":"",
 "sHakkouKaisiDay":"00000000",
 "sHakkouSaisyuDay":"00000000",
 "sKessanC":"01",
 "sKessanDay":"20170328",
 "sZyouzyouOutouDay":"00000000",
 "sNiruiKizituC":"0",
 "sOogutiKabusu":"0",
 "sOogutiKingaku":"0",
 "sBadenpyouOutputYNC":"2",
 "sHosyoukinDaiyouKakeme":"80.000000",
 "sDaiyouHyoukaTanka":"3840.000000",
 "sKikoSankaC":"1",
 "sKarikessaiC":"",
 "sYusenSizyou":"00",
 "sMukigenC":"",
 "sGyousyuCode":"0050",
 "sGyousyuName":"水産・農林業",
 "sSorC":"",
 "sCreateDate":"",
 "sUpdateDate":"",
 "sUpdateNumber":""
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMIssueMstKabu |
| sIssueCode | 銘柄コード | 例:6501 |
| sIssueName | 銘柄名称 | 例:極 洋 |
| sIssueNameRyaku | 銘柄名略称 | 例:極洋 |
| sIssueNameKana | 銘柄名（カナ） | 例:キヨクヨウ |
| sIssueNameEizi | 銘柄名（英語表記） | 例:KYOKUYO |
| sTokuteiF | 特定口座対象Ｃ | 1：特定参加<br>0：不参加<br> |
| sHikazeiC | 非課税対象Ｃ |  |
| sZyouzyouHakkouKabusu | 上場発行株数 | 9 |
| sKenriotiFlag | 権利落ちフラグ |  |
| sKenritukiSaisyuDay | 権利付最終日 |  |
| sZyouzyouNyusatuC | 上場・入札Ｃ |  |
| sNyusatuKaizyoDay | 入札解除日 |  |
| sNyusatuDay | 入札日 |  |
| sBaibaiTani | 売買単位 | 9 |
| sBaibaiTaniYoku | 売買単位(翌営業日) | 9 |
| sBaibaiTeisiC | 売買停止Ｃ | " ":通常（無）<br>0:解除<br>9:停止中<br> |
| sHakkouKaisiDay | 発行開始日 |  |
| sHakkouSaisyuDay | 発行最終日 |  |
| sKessanC | 決算Ｃ |  |
| sKessanDay | 決算日 |  |
| sZyouzyouOutouDay | 上場応答日 |  |
| sNiruiKizituC | 二類期日Ｃ |  |
| sOogutiKabusu | 大口株数 |  |
| sOogutiKingaku | 大口金額 |  |
| sBadenpyouOutputYNC | 場伝票出力有無Ｃ |  |
| sHosyoukinDaiyouKakeme | 保証金代用掛目 | 9.999999 |
| sDaiyouHyoukaTanka | 代用証券評価単価 | 9.999999 |
| sKikoSankaC | 機構参加Ｃ |  |
| sKarikessaiC | 仮決済Ｃ |  |
| sYusenSizyou | 優先市場 | 00：東証 |
| sMukigenC | 無期限対象Ｃ |  |
| sGyousyuCode | 業種コード | 0050:水産・農林業<br>1050:鉱業<br>2050:建設業<br>3050:食料品<br>3100:繊維製品<br>3150:パルプ・紙<br>3200:化学<br>3250:医薬品<br>3300:石油石炭製品<br>3350:ゴム製品<br>3400:ｶﾞﾗｽ土石製品<br>3450:鉄鋼<br>3500:非鉄金属<br>3550:金属製品<br>3600:機械<br>3650:電気機器<br>3700:輸送用機器<br>3750:精密機器<br>3800:その他製品<br>4050:電気・ガス業<br>5050:陸運業<br>5100:海運業<br>5150:空運業<br>5200:倉庫運輸関連<br>5250:情報・通信業<br>6050:卸売業<br>6100:小売業<br>7050:銀行業<br>7100:証券商品先物<br>7150:保険業<br>7200:その他金融業<br>8050:不動産業<br>9050:サービス業<br>9999:その他<br> |
| sGyousyuName | 業種コード名 | sGyousyuCode 参照 |
| sSorC | ＳＯＲ対象銘柄Ｃ |  |
| sCreateDate | 作成日時 |  |
| sUpdateDate | 更新日時 |  |
| sUpdateNumber | 更新通番 |  |

  
  

### 株式銘柄市場マスタ

```
{
 "sCLMID":"CLMIssueSizyouMstKabu",
 "sIssueCode":"1301",
 "sZyouzyouSizyou":"00",
 "sSystemC":"",
 "sNehabaMin":"3140.000000",
 "sNehabaMax":"4540.000000",
 "sIssueKubunC":" ",
 "sNehabaSizyouC":"",
 "sSinyouC":"1",
 "sSinkiZyouzyouDay":"00000000",
 "sNehabaKigenDay":"",
 "sNehabaKiseiC":"",
 "sNehabaKiseiTi":"",
 "sNehabaCheckKahiC":"",
 "sIssueBubetuC":"1",
 "sZenzituOwarine":"3840.000000",
 "sNehabaSansyutuSizyouC":"",
 "sIssueKisei1C":"",
 "sIssueKisei2C":"",
 "sZyouzyouKubun":"01",
 "sZyouzyouHaisiDay":"00000000",
 "sSizyoubetuBaibaiTani":"",
 "sSizyoubetuBaibaiTaniYoku":"",
 "sYobineTaniNumber":"101",
 "sYobineTaniNumberYoku":"101",
 "sZyouhouSource":"",
 "sZyouhouCode":"",
 "sKouboPrice":"",
 "sCreateDate":"",
 "sUpdateDate":"",
 "sUpdateNumber":""
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMIssueSizyouMstKabu |
| sIssueCode | 銘柄コード | 例:6501 |
| sZyouzyouSizyou | 上場市場 | 00：東証 |
| sSystemC | システムＣ |  |
| sNehabaMin | 値幅下限 | 9.999999 |
| sNehabaMax | 値幅上限 | 9.999999 |
| sIssueKubunC | 銘柄区分Ｃ | "":通常（無）<br>01:新興市場<br>03:ETN(新興市場)<br>04:ETN<br>05:プロ向け市場<br> |
| sNehabaSizyouC | 値幅市場Ｃ |  |
| sSinyouC | 信用Ｃ | 1:貸借銘柄<br>2:信用制度銘柄<br>3:一般信用銘柄<br> |
| sSinkiZyouzyouDay | 新規上場日 | YYYYMMDD,00000000 |
| sNehabaKigenDay | 値幅期限日 |  |
| sNehabaKiseiC | 値幅規制Ｃ |  |
| sNehabaKiseiTi | 値幅規制値 |  |
| sNehabaCheckKahiC | 値幅チェック可否Ｃ |  |
| sIssueBubetuC | 銘柄部別Ｃ | 1:１部<br>2:２部<br>3:３部(店頭)<br>4:４部(外国)<br> |
| sZenzituOwarine | 前日終値 | 9.999999 |
| sNehabaSansyutuSizyouC | 値幅算出市場Ｃ |  |
| sIssueKisei1C | 銘柄規制１Ｃ |  |
| sIssueKisei2C | 銘柄規制２Ｃ |  |
| sZyouzyouKubun | 上場区分 | 00：下記以外<br>01：東証時は「プライム」、名証時は「プレミア」、他は「一部」<br>02：東証時は「スタンダード」、名証時は「メイン」、他は「二部」<br>03：東証時は「プライム（外国銘柄）」、名証時は「プレミア（外国銘柄）」、他は「一部（外国銘柄）」<br>04：東証時は「スタンダード（外国銘柄）」、名証時は「メイン（外国銘柄）」、他は「二部（外国銘柄）」<br>07：欠番（現在QNFSデータなし)<br>09：グロース<br>11：グロース（外国銘柄）<br>12：アンビシャス市場<br>13：Q-Board（内国銘柄）<br>14：ネクスト（内国銘柄）<br>15：ネクスト（外国銘柄）<br>16：（日本銀行）<br>17：欠番（現在QNFSデータなし)<br>18：欠番（現在QNFSデータなし)<br>19：本則市場(外国銘柄)<br>20：Q-Board（外国銘柄）<br>21：TPM(国内銘柄)<br>22：TPMF(外国銘柄)<br> |
| sZyouzyouHaisiDay | 上場廃止日 | YYYYMMDD,00000000 |
| sSizyoubetuBaibaiTani | 売買単位 |  |
| sSizyoubetuBaibaiTaniYoku | 売買単位(翌営業日) |  |
| sYobineTaniNumber | 呼値の単位番号 | CLMYobine.sYobineTaniNumber 参照 |
| sYobineTaniNumberYoku | 呼値の単位番号(翌営業日) | CLMYobine.sYobineTaniNumber 参照 |
| sZyouhouSource | 情報系ソース |  |
| sZyouhouCode | 情報系コード |  |
| sKouboPrice | 公募価格 |  |
| sCreateDate | 作成日時 |  |
| sUpdateDate | 更新日時 |  |
| sUpdateNumber | 更新通番 |  |

  
  

### 株式銘柄別・市場別規制

```
{
 "sCLMID":"CLMIssueSizyouKiseiKabu",
 "sSystemKouzaKubun":"102",
 "sIssueCode":"6501",
 "sZyouzyouSizyou":"00",
 "sTeisiKubun":"1",
 "sGenbutuKaituke":"1",
 "sGenbutuKaitukeYoku":"1",
 "sGenbutuUrituke":"1",
 "sGenbutuUritukeYoku":"1",
 "sSeidoSinyouSinkiKaitate":"1",
 "sSeidoSinyouSinkiKaitateYoku":"1",
 "sSeidoSinyouSinkiUritate":"1",
 "sSeidoSinyouSinkiUritateYoku":"1",
 "sSeidoSinyouKaiHensai":"1",
 "sSeidoSinyouKaiHensaiYoku":"1",
 "sSeidoSinyouUriHensai":"1",
 "sSeidoSinyouUriHensaiYoku":"1",
 "sSeidoSinyouGenbiki":"1",
 "sSeidoSinyouGenbikiYoku":"1",
 "sSeidoSinyouGenwatasi":"1",
 "sSeidoSinyouGenwatasiYoku":"1",
 "sIppanSinyouSinkiKaitate":"1",
 "sIppanSinyouSinkiKaitateYoku":"1",
 "sIppanSinyouSinkiUritate":"1",
 "sIppanSinyouSinkiUritateYoku":"1",
 "sIppanSinyouKaiHensai":"1",
 "sIppanSinyouKaiHensaiYoku":"1",
 "sIppanSinyouUriHensai":"1",
 "sIppanSinyouUriHensaiYoku":"1",
 "sIppanSinyouGenbiki":"1",
 "sIppanSinyouGenbikiYoku":"1",
 "sIppanSinyouGenwatasi":"1",
 "sIppanSinyouGenwatasiYoku":"1",
 "sZizenCyouseiC":"1",
 "sZizenCyouseiCYoku":"1",
 "sSokuzituNyukinC":"1",
 "sSokuzituNyukinCYoku":"1",
 "sSokuzituNyukinKiseiDate":"20231101123000",
 "sSinyouSyutyuKubun":"1",
 "sSinyouSyutyuKubunYoku":"1",
 "sCreateDate":"",
 "sUpdateDate":"",
 "sUpdateNumber":""
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMIssueSizyouKiseiKabu |
| sSystemKouzaKubun | システム口座区分 | 102：ｅ支店 |
| sIssueCode | 銘柄コード | 例:6501 |
| sZyouzyouSizyou | 上場市場 | 00：東証 |
| sTeisiKubun | 停止区分 | 0:通常（無）<br>1:取引禁止<br>2:成行禁止<br>3:端株禁止<br> |
| sGenbutuKaituke | 現物/買付 | sTeisiKubun 参照 |
| sGenbutuKaitukeYoku | 現物/買付（翌営業日） | sTeisiKubun 参照 |
| sGenbutuUrituke | 現物/売付 | sTeisiKubun 参照 |
| sGenbutuUritukeYoku | 現物/売付（翌営業日） | sTeisiKubun 参照 |
| sSeidoSinyouSinkiKaitate | 制度信用/買建 | sTeisiKubun 参照 |
| sSeidoSinyouSinkiKaitateYoku | 制度信用/買建（翌営業日） | sTeisiKubun 参照 |
| sSeidoSinyouSinkiUritate | 制度信用/売建 | sTeisiKubun 参照 |
| sSeidoSinyouSinkiUritateYoku | 制度信用/売建（翌営業日） | sTeisiKubun 参照 |
| sSeidoSinyouKaiHensai | 制度信用/買返済 | sTeisiKubun 参照 |
| sSeidoSinyouKaiHensaiYoku | 制度信用/買返済（翌営業日） | sTeisiKubun 参照 |
| sSeidoSinyouUriHensai | 制度信用/売返済 | sTeisiKubun 参照 |
| sSeidoSinyouUriHensaiYoku | 制度信用/売返済（翌営業日） | sTeisiKubun 参照 |
| sSeidoSinyouGenbiki | 制度信用/現引 | sTeisiKubun 参照 |
| sSeidoSinyouGenbikiYoku | 制度信用/現引（翌営業日） | sTeisiKubun 参照 |
| sSeidoSinyouGenwatasi | 制度信用/現渡 | sTeisiKubun 参照 |
| sSeidoSinyouGenwatasiYoku | 制度信用/現渡（翌営業日） | sTeisiKubun 参照 |
| sIppanSinyouSinkiKaitate | 一般信用/買建 | sTeisiKubun 参照 |
| sIppanSinyouSinkiKaitateYoku | 一般信用/買建（翌営業日） | sTeisiKubun 参照 |
| sIppanSinyouSinkiUritate | 一般信用/売建 | sTeisiKubun 参照 |
| sIppanSinyouSinkiUritateYoku | 一般信用/売建（翌営業日） | sTeisiKubun 参照 |
| sIppanSinyouKaiHensai | 一般信用/買返済 | sTeisiKubun 参照 |
| sIppanSinyouKaiHensaiYoku | 一般信用/買返済（翌営業日） | sTeisiKubun 参照 |
| sIppanSinyouUriHensai | 一般信用/売返済 | sTeisiKubun 参照 |
| sIppanSinyouUriHensaiYoku | 一般信用/売返済（翌営業日） | sTeisiKubun 参照 |
| sIppanSinyouGenbiki | 一般信用/現引 | sTeisiKubun 参照 |
| sIppanSinyouGenbikiYoku | 一般信用/現引（翌営業日） | sTeisiKubun 参照 |
| sIppanSinyouGenwatasi | 一般信用/現渡 | sTeisiKubun 参照 |
| sIppanSinyouGenwatasiYoku | 一般信用/現渡（翌営業日） | sTeisiKubun 参照 |
| sZizenCyouseiC | 事前調整有無 | 0：なし（無効）<br>1：あり（有効）<br> |
| sZizenCyouseiCYoku | 事前調整有無（翌営業日） | sZizenCyouseiC 参照 |
| sSokuzituNyukinC | 即日入金規制有無 | sZizenCyouseiC 参照 |
| sSokuzituNyukinCYoku | 即日入金規制有無（翌営業日） | sZizenCyouseiC 参照 |
| sSokuzituNyukinKiseiDate | 即日入金規制日時 | YYYYMMDDHHMMSS,00000000000000 |
| sSinyouSyutyuKubun | 信用一極集中区分 | 0：なし<br>1：あり<br>2：日々公表銘柄<br> |
| sSinyouSyutyuKubunYoku | 信用一極集中区分（翌営業日） | sSinyouSyutyuKubun 参照 |
| sCreateDate | 作成日時 |  |
| sUpdateDate | 更新日時 |  |
| sUpdateNumber | 更新通番 |  |

  
  

### 先物銘柄マスタ

```
{
 "sCLMID":"CLMIssueMstSak",
 "sIssueCode":"160060018",
 "sIssueName":"日経２２５ 25年06月",
 "sIssueNameEizi":"NS225 2506",
 "sSakOpSyouhin":"18",
 "sGensisanKubun":"04",
 "sGensisanCode":"101",
 "sGengetu":"202506",
 "sZyouzyouSizyou":"01",
 "sTorihikiStartDay":"20180717",
 "sLastBaibaiDay":"20250612",
 "sTaniSuryou":"1",
 "sYobineTaniNumber":"318",
 "sZyouhouSource":"",
 "sZyouhouCode":"",
 "sNehabaMin":"10000.000000",
 "sNehabaMax":"30000.000000",
 "sIssueKisei1C":"",
 "sBaibaiTeisiC":" ",
 "sZenzituOwarine":"31070.000000",
 "sBaDenpyouOutputUmuC":"",
 "sCreateDate":"",
 "sUpdateDate":"",
 "sUpdateNumber":""
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMIssueMstSak |
| sIssueCode | 銘柄コード | 例:160060018 |
| sIssueName | 銘柄名 | 例:日経２２５ 25年06月 |
| sIssueNameEizi | 銘柄名（英語表記） | 例:NS225 2506 |
| sSakOpSyouhin | 先物ＯＰ商品 | 01：長期国債<br>02：超長期国債<br>04：中期国債<br>05：TOPIX<br>06：TOPIXミニ<br>07：ミニ長期国債<br>08：TOPIX配当指数<br>09：S&P/TOPIX150<br>10：株先50<br>11：東証ｸﾞﾛｰｽ250先物<br>15：日経平均VI<br>16：日経300<br>17：日経平均・配当指数<br>18：日経225<br>19：日経225ミニ<br>22:ＪＰＸ日経４００先物<br>25：オプション25<br>30：東証電気機器株価指数<br>31：東証輸送用機器株価指数<br>32：東証銀行業株価指数<br>63：TOPIXcore30<br>64：TOPIXcore30配当<br>69：東証REIT指数<br>70：ハイテク指数<br>71：フィナンシャル指数<br>72：コンシューマー指数<br>73：NYダウ<br>74：CNX Nifty指数<br>75：MSCI Japan指数<br>76：RNプライム指数<br> |
| sGensisanKubun | 原資産区分 | 03：国債<br>04：指数<br> |
| sGensisanCode | 原資産コード | 601：長期国債<br>602：超長期国債<br>604：中期国債<br>151：TOPIX<br>178：TOPIX配当指数<br>112：日経平均配当指数<br>171：TOPIXCore30<br>179：Core30配当指数<br>155：東証REIT指数<br>101：日経225<br>140：RNプライム指数<br>144：大証NYダウ<br>145：日経平均VI<br>146：CNX Nifty指数<br> |
| sGengetu | <限月/td> | YYYYMM |
| sZyouzyouSizyou | 上場市場 | 01:東証 |
| sTorihikiStartDay | 取引開始日 | YYYYMMDD |
| sLastBaibaiDay | 最終売買日 | YYYYMMDD |
| sTaniSuryou | 単位数量 | 9 |
| sYobineTaniNumber | 呼値の単位番号 | CLMYobine.sYobineTaniNumber 参照 |
| sZyouhouSource | 情報系ソース |  |
| sZyouhouCode | 情報系コード |  |
| sNehabaMin | 値幅下限 | 9.999999 |
| sNehabaMax | 値幅上限 | 9.999999 |
| sIssueKisei1C | 銘柄規制１Ｃ |  |
| sBaibaiTeisiC | 売買停止Ｃ | CLMIssueMstKabu.sBaibaiTeisiC 参照 |
| sZenzituOwarine | 前日終値 | 9.999999 |
| sBaDenpyouOutputUmuC | 場伝票出力有無Ｃ |  |
| sCreateDate | 作成日時 |  |
| sUpdateDate | 更新日時 |  |
| sUpdateNumber | 更新通番 |  |

  
  

### オプション銘柄マスタ

```
{
 "sCLMID":"CLMIssueMstOp",
 "sIssueCode":"130030005",
 "sIssueName":"ＴＯＰＩＸ 2025/03 P- 2000",
 "sIssueNameEizi":"TPX 2503P2000",
 "sSakOpSyouhin":"05",
 "sGensisanKubun":" ",
 "sGensisanCode":" ",
 "sGengetu":"202503",
 "sZyouzyouSizyou":"01",
 "sKousiPrice":"2000.000000",
 "sPutCall":"5",
 "sTorihikiStartDay":"20230908",
 "sLastBaibaiDay":"20250313",
 "sKenrikousiLastDay":"00000000",
 "sTaniSuryou":"1",
 "sYobineTaniNumber":"405",
 "sZyouhouSource":"",
 "sZyouhouCode":"",
 "sNehabaMin":"0.100000",
 "sNehabaMax":"328.500000",
 "sIssueKisei1C":"",
 "sZenzituOwarine":"77.500000",
 "sZenzituRironPrice":"",
 "sBaDenpyouOutputUmuC":"",
 "sCreateDate":"",
 "sUpdateDate":"",
 "sUpdateNumber":"",
 "sATMFlag":""
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMIssueMstOp |
| sIssueCode | 銘柄コード | 例:130030005 |
| sIssueName | 銘柄名 | ＴＯＰＩＸ 2025/03 P- 2000 |
| sIssueNameEizi | 銘柄名（英語表記） | 例:TPX 2503P2000 |
| sSakOpSyouhin | 先物ＯＰ商品 | CLMIssueMstSak.sSakOpSyouhin 参照 |
| sGensisanKubun | 原資産区分 | CLMIssueMstSak.sGensisanKubun 参照 |
| sGensisanCode | 原資産コード | CLMIssueMstSak.sGensisanCode 参照 |
| sGengetu | <限月/td> | YYYYMM |
| sZyouzyouSizyou | 上場市場 | 01:東証 |
| sKousiPrice | 行使価格 | 9.999999 |
| sPutCall | プット・コール | 5：プット<br>7：コール<br> |
| sTorihikiStartDay | 取引開始日 | YYYYMMDD |
| sLastBaibaiDay | 最終売買日 | YYYYMMDD |
| sKenrikousiLastDay | 権利行使最終日 | YYYYMMDD,00000000 |
| sTaniSuryou | 単位数量 | 9 |
| sYobineTaniNumber | 呼値の単位番号 | CLMYobine.sYobineTaniNumber 参照 |
| sZyouhouSource | 情報系ソース |  |
| sZyouhouCode | 情報系コード |  |
| sNehabaMin | 値幅下限 | 9.999999 |
| sNehabaMax | 値幅上限 | 9.999999 |
| sIssueKisei1C | 銘柄規制１Ｃ |  |
| sZenzituOwarine | 前日終値 | 9.999999 |
| sZenzituRironPrice | 前日理論価格 |  |
| sBaDenpyouOutputUmuC | 場伝票出力有無Ｃ |  |
| sCreateDate | 作成日時 |  |
| sUpdateDate | 更新日時 |  |
| sUpdateNumber | 更新通番 |  |
| sATMFlag | アットザマネーフラグ |  |

  
  

### 派生銘柄別・市場別規制

```
{
 "sCLMID":"CLMIssueSizyouKiseiHasei",
 "sSystemKouzaKubun":"102",
 "sIssueCode":"160060018",
 "sZyouzyouSizyou":"01",
 "sTeisiKubun":"1",
 "sKaitate":"1",
 "sKaitateYoku":"1",
 "sUritate":"1",
 "sUritateYoku":"1",
 "sKaiHensai":"1",
 "sKaiHensaiYoku":"1",
 "sUriHensai":"1",
 "sUriHensaiYoku":"1",
 "sCreateDate":"",
 "sUpdateDate":"",
 "sUpdateNumber":""
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMIssueSizyouKiseiHasei |
| sSystemKouzaKubun | システム口座区分 | 102：ｅ支店 |
| sIssueCode | 銘柄コード | 例:160060018 |
| sZyouzyouSizyou | 上場市場 | 01:東証 |
| sTeisiKubun | 停止区分 | 0：通常（無）<br>1：取引禁止<br>2：成行禁止<br>3：端株禁止<br> |
| sKaitate | 買建 | sTeisiKubun 参照 |
| sKaitateYoku | 買建（翌営業日） | sTeisiKubun 参照 |
| sUritate | 売建 | sTeisiKubun 参照 |
| sUritateYoku | 売建（翌営業日） | sTeisiKubun 参照 |
| sKaiHensai | 買返済 | sTeisiKubun 参照 |
| sKaiHensaiYoku | 買返済（翌営業日） | sTeisiKubun 参照 |
| sUriHensai | 売返済 | sTeisiKubun 参照 |
| sUriHensaiYoku | 売返済（翌営業日） | sTeisiKubun 参照 |
| sCreateDate | 作成日時 |  |
| sUpdateDate | 更新日時 |  |
| sUpdateNumber | 更新通番 |  |

  
  

### 代用掛目

```
{
 "sCLMID":"CLMDaiyouKakeme",
 "sSystemKouzaKubun":"102",
 "sIssueCode":"1352",
 "sTekiyouDay":"20220422",
 "sHosyokinDaiyoKakeme":"0.00",
 "sDeleteDay":"",
 "sCreateDate":"",
 "sUpdateNumber":"",
 "sUpdateDate":""
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMDaiyouKakeme |
| sSystemKouzaKubun | システム口座区分 | 102：ｅ支店 |
| sIssueCode | 銘柄コード | 例:6501 |
| sTekiyouDay | 適用日 | YYYYMMDD |
| sHosyokinDaiyoKakeme | 保証金代用掛目 | 9.99999 |
| sDeleteDay | 削除日 |  |
| sCreateDate | 作成日時 |  |
| sUpdateNumber | 更新通番 |  |
| sUpdateDate | 更新日時 |  |

  
  

### 保証金マスタ

```
{
 "sCLMID":"CLMHosyoukinMst",
 "sSystemKouzaKubun":"102",
 "sIssueCode":"1356",
 "sZyouzyouSizyou":"00",
 "sHenkouDay":"20230110",
 "sDaiyoHosyokinRitu":"60.000000",
 "sGenkinHosyokinRitu":"0.000000",
 "sCreateDate":"",
 "sUpdateNumber":"",
 "sUpdateDate":""
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMHosyoukinMst |
| sSystemKouzaKubun | システム口座区分 | 102：ｅ支店 |
| sIssueCode | 銘柄コード | 例:6501 |
| sZyouzyouSizyou | 上場市場 | 00：東証 |
| sHenkouDay | 変更日 | YYYYMMDD |
| sDaiyoHosyokinRitu | 代用保証金率(%) | 9.999999 |
| sGenkinHosyokinRitu | 現金保証金率(%) | 9.999999 |
| sCreateDate | 作成日時 |  |
| sUpdateNumber | 更新通番 |  |
| sUpdateDate | 更新日時 |  |

  
  

### 取引所エラー等理由コード

```
{
 "sCLMID":"CLMOrderErrReason",
 "sErrReasonCode":"-110007",
 "sErrReasonText":"銘柄が存在しない"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMOrderErrReason |
| sErrReasonCode | 取引所エラー等理由コード | 取引所エラー等理由コード |
| sErrReasonText | 取引所エラー等理由テキスト | 取引所エラー等理由テキスト |

  
  

### 初期ダウンロード終了通知

```
{
 "sCLMID":"CLMEventDownloadComplete"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMEventDownloadComplete |

  
  

## マスタ情報問合取得

### 要求

```
{
 "sCLMID":"CLMMfdsGetMasterData",
 "sTargetCLMID":"CLMIssueMstKabu,CLMOrderErrReason",
 "sTargetColumn":"sIssueCode,sIssueName,sErrReasonCode,sErrReasonText"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMMfdsGetMasterData |
| sTargetCLMID | 対象機能ＩＤ | 取得したいマスタ情報の機能ＩＤをカンマ区切りで羅列する。<br>未指定「""」時は全マスタ情報。<br>対象機能ＩＤ：<br>・CLMIssueMstKabu<br>・CLMIssueSizyouMstKabu<br>・CLMIssueMstSak<br>・CLMIssueMstOp<br>・CLMIssueMstOther【注意１】参照<br>・CLMIssueMstIndex【注意２】参照<br>・CLMIssueMstFx【注意２】参照<br>・CLMOrderErrReason<br>・CLMDateZyouhou<br>例："CLMIssueMstKabu,CLMOrderErrReason"<br> |
| sTargetColumn | 対象項目 | 各マスタ情報で取得したい項目をカンマ区切りで羅列する。<br>未指定「""」時は全項目。<br>例："sIssueCode,sIssueName"<br> |

【注意】  
　各機能ＩＤ毎項目説明は[CLMEventDownload](#CLMEventDownload)の２．以降を参照。  
  
　応答項目中、区分値等の定義記載が無い項目値について  
　値が「」（空文字列）または「０」の場合、値が無い意味である。  
  
【注意１】  
　マスタ情報ダウンロードには無い株価ボード、ｅ支店・ＡＰＩ独自で取り扱う  
　時価情報配信対象の銘柄コード、銘柄名称（それ以外の項目は無い）を取得可能。  
  
【注意２】  
　CLMIssueMstOther では指数＋為替（の両方）が取得できますが、  
　指数と為替を個別に取得できるよう新たに追加。  

  

  
  

### 応答

```
{
 "sCLMID":"CLMMfdsGetMasterData",
 "CLMIssueMstKabu":
 [
  {
   "sIssueCode":"oxox",
   "sIssueName":"oxox",
  },
   .
   .
   .
 ],
 "CLMOrderErrReason":
 [
  {
   "sErrReasonCode":"oxox",
   "sErrReasonText":"oxox",
  },
   .
   .
   .
 ]
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMMfdsGetMasterData |
| CLMIssueMstKabu | 対象機能ＩＤ | 該当情報を配列で返す |
| 　sIssueCode | 対象項目 | 値 |
| 　sIssueName | 対象項目 | 値 |

  
  

## ニュースヘッダー問合取得

### 要求

```
{
 "sCLMID":"CLMMfdsGetNewsHead",
＊＊＊＊以下は任意指定項目、指定項目をＡＮＤ条件で検索＊＊＊＊
 "p_CG":"",
 "p_IS":"",
 "p_DT_FROM":"",
 "p_DT_TO":"",
 "p_REC_OFST":"",
 "p_REC_LIMT":""
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMMfdsGetNewsHead |
| p\_CG | カテゴリコード | 対象カテゴリコードを１つ指定<br> |
| p\_IS | カテゴリコード | 対象銘柄コードを１つ指定する<br> |
| p\_DT\_FROM | 日付（From) | ニュース日付（YYYYMMDD）範囲指定（from）<br>N≧fromで検索<br> |
| p\_DT\_TO | 日付（To） | ニュース日付（YYYYMMDD）範囲指定（to）<br>N≦toで検索<br> |
| p\_REC\_OFST | レコード取得位置 | レコード取得位置（デフォルト＝０、直近先頭の意味）<br>指定条件検索後の位置<br> |
| p\_REC\_LIMT | レコード取得件数最大 | レコード取得件数最大（デフォルト＝１００）<br>指定条件検索後の件数（最大１００）<br> |

【注意】  
　機能ＩＤ以外は任意指定項目で指定項目をＡＮＤ条件で検索します。  
　ニュースＩＤの降（新しいデータ）順に検索します。  

  

  
  

### 応答

```
{
 "sCLMID":"CLMMfdsGetNewsHead",
 "p_REC_MAX":"26359",
 "aCLMMfdsNewsHead":
 [
  {
   "p_ID":"20230512153000_OBM9789",
   "p_DT":"20230512",
   "p_TM":"1530",
   "p_CGL":"120",
   "p_GNL":"62104",
   "p_ISL":"4838",
   "p_HDL":"JTNDVERuZXQlM0VB...."
  },
   .
   .
   .
 ]
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMMfdsGetNewsHead |
| p\_REC\_MAX | レコード件数 | 取得（検索条件に合致した全）レコード数<br>下記配列の件数ではない<br> |
| aCLMMfdsNewsHead | 取得リスト | 以下項目を配列で応答 |
| 　p\_ID | ニュースＩＤ | 情報（レコード）識別用ユニーク値 |
| 　p\_DT | ニュース日付 | YYYYMMDD<br>【注意１】参照<br> |
| 　p\_TM | ニュース時刻 | HHMMSS<br>【注意１】参照<br> |
| 　p\_CGL | ニュースカテゴリリスト | 複数設定時は「|」区切り<br>【注意２】参照<br> |
| 　p\_GNL | ニュースジャンルリスト | 複数設定時は「|」区切り<br>【注意２】参照<br> |
| 　p\_ISL | ニュース関連銘柄コードリスト | 複数設定時は「|」区切り<br> |
| 　p\_HDL | ニュースヘッドライン（タイトル） | ShiftJIS 日本語コード文字列を BASE64 変換し設定<br>取得側で各デコード後利用する<br> |

【注意】  
　取得レコードがあったら aCLMMfdsNewsHead に該当情報を設定します。  
  
【注意１】  
　ニュース関連システムの仕様でニュースＩＤ（処理順に採番される仕様）の降順にソートしたリストを応答する。  
　そのため、データとしてニュース日付、ニュース時刻を返すが、その順序はニュース関連システムの仕様で保証されない。  
  
【注意２】  
　カテゴリ及び、ジャンルについては  
　[立花証券・ｅ支店・ＡＰＩ（ｖ４ｒ７）、EVENT I/F 利用方法、データ仕様](#CLMMfdsGetNewsHead)、「３．（５）NS」参照。  

  

  
  

## ニュースボディー問合取得

### 要求

```
{
 "sCLMID":"CLMMfdsGetNewsBody",
 "p_ID":"20230315121900_NYU8165"
}
```

  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMMfdsGetNewsBody |
| p\_ID | ニュースＩＤ | 情報（レコード）識別用ユニーク値 |

  
  

### 応答

```
{
 "sCLMID":"CLMMfdsGetNewsBody",
 "p_ID":"20230315121900_NYU8165"
 "aCLMMfdsNewsBody":
 [
  {
   "p_ID":"20230315121900_NYU8165",
   "p_DT":"20230315",
   "p_TM":"121900",
   "p_CGL":"110",
   "p_GNL":"60010",
   "p_ISL":"8070|3657|6822...",
   "p_HDL":"JTNDVERuZXQlM0VB....",
   "p_TX":"JTNDVERuZXQlM0VB...."
  },
   .
   .
   .
 ]
}
```

  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMMfdsGetNewsBody |
| p\_ID | ニュースＩＤ | 要求設定値 |
| aCLMMfdsNewsBody | 取得リスト | 以下項目を配列で応答 |  |
| 　p\_ID | ニュースＩＤ | 情報（レコード）識別用ユニーク値 |
| 　p\_DT | ニュース日付 | YYYYMMDD<br>【注意１】参照<br> |
| 　p\_TM | ニュース時刻 | HHMMSS<br>【注意１】参照<br> |
| 　p\_CGL | ニュースカテゴリリスト | 複数設定時は「|」区切り<br>【注意２】参照<br> |
| 　p\_GNL | ニュースジャンルリスト | 複数設定時は「|」区切り<br>【注意２】参照<br> |
| 　p\_ISL | ニュース関連銘柄コードリスト | 複数設定時は「|」区切り<br> |
| 　p\_HDL | ニュースヘッドライン（タイトル） | ShiftJIS 日本語コード文字列を BASE64 変換し設定<br>取得側で各デコード後利用する<br> |
| 　p\_TX | ニュースボディー（本文） | ShiftJIS 日本語コード文字列を BASE64 変換し設定<br>取得側で各デコード後利用する<br> |

【注意】  
　取得レコードがあったら aCLMMfdsNewsBody に該当情報を設定します。  
  
【注意１】  
　ニュース関連システムの仕様でニュースＩＤ（処理順に採番される仕様）の降順にソートしたリストを応答する。  
　そのため、データとしてニュース日付、ニュース時刻を返すが、その順序はニュース関連システムの仕様で保証されない。  
  
【注意２】  
　カテゴリ及び、ジャンルについては  
　[立花証券・ｅ支店・ＡＰＩ（ｖ４ｒ７）、EVENT I/F 利用方法、データ仕様](#CLMMfdsGetNewsBody)、「３．（５）NS」参照。  

  

  
  

## 銘柄詳細情報問合取得

### 要求

```
{
 "sCLMID":"CLMMfdsGetIssueDetail",
 "sTargetIssueCode":"6501,7203",
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMMfdsGetIssueDetail |
| sTargetIssueCode | 対象銘柄コード | 取得したい銘柄コードをカンマ区切りで羅列<br>【注意１】参照<br> |

【注意】  
　応答項目中、値が「」（空文字列）は値が無い意味である。  
  
【注意１】  
　最大１２０銘柄まで指定可能、１２０超過分は無視。  

  

  
  

### 応答

```
{
 "sCLMID":"CLMMfdsGetIssueDetail",
 "aCLMMfdsIssueDetail":
 [
  {
   "sIssueCode":"6501",
   "pBPSB":"6155.38",
   "pCLOE":"2025/03/28",
   "pEPSF":"131.06",
   "pEXRD":"2024/06/27",
   "pIDVE":"2025/09/29",
   "pROEL":"10.52",
   "pRPER":"30.1",
   "pSPBR":"4.99",
   "pSPRO":"1.54",
   "pSYIE":"1.03",
   "pYHPD":"2024/12/05",
   "pYHPR":"4145",
   "pYLPD":"2024/08/05",
   "pYLPR":"2584.0"
  },
   .
   .
   .
 ]
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMMfdsGetIssueDetail |
| aCLMMfdsIssueDetail | 取得リスト | 以下項目を配列で応答 |
| 　sIssueCode | 対象銘柄コード | 要求設定値 |
| 　pBPSB | BPS（実績）／一株資産(実績最新・連結) |  |
| 　pCLOE | 落日（本決算）／配当権利落日 | YYYY/MM/DD |
| 　pEPSF | EPS（予想）／一株利益(予想・通期連結) |  |
| 　pEXRD | 最終落日（決算期以外） | YYYY/MM/DD |
| 　pIDVE | 落日（中間決算）／中間配当権利落日 | YYYY/MM/DD |
| 　pROEL | ROE（予想） |  |
| 　pRPER | PER（予想）／連結優先　PER |  |
| 　pSPBR | PBR（実績）／PBR(単純) |  |
| 　pSPRO | 株式益回り（予想）／益回り(単純) |  |
| 　pSYIE | 配当利回り（予想）／利回り(単純) |  |
| 　pYHPD | 年初来高値：更新日 | YYYY/MM/DD |
| 　pYHPR | 年初来高値 |  |
| 　pYLPD | 年初来安値：更新日 | YYYY/MM/DD |
| 　pYLPR | 年初来安値 |  |

  
  

## 証金残情報問合取得

### 要求

```
{
 "sCLMID":"CLMMfdsGetSyoukinZan",
 "sTargetIssueCode":"6501,7203",
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMMfdsGetSyoukinZan |
| sTargetIssueCode | 対象銘柄コード | 取得したい銘柄コードをカンマ区切りで羅列<br>【注意１】参照<br> |

【注意】  
　応答項目中、値が「」（空文字列）は値が無い意味である。  
  
【注意１】  
　最大１２０銘柄まで指定可能、１２０超過分は無視。  

  

  
  

### 応答

```
{
 "sCLMID":"CLMMfdsGetSyoukinZan",
 "aCLMMfdsSyoukinZan":
 [
  {
   "sIssueCode":"6501",
   "pSFC6":"24500",
   "pSFD":"2024/12/30",
   "pSFD6":"10.3",
   "pSFF6":"239600",
   "pSFG6":"21300",
   "pSFKS":"2",
   "pSFL6":"21900",
   "pSFN6":"235900",
   "pSFP6":"600",
   "pSFR6":"64.75",
   "pSFS6":"3700",
   "pSSG6":"-3200",
   "pSSL6":"0",
   "pSSP6":"3200"
  },
   .
   .
   .
 ]
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMMfdsGetSyoukinZan |
| aCLMMfdsSyoukinZan | 取得リスト | 以下項目を配列で応答 |
| 　sIssueCode | 対象銘柄コード | 要求設定値 |
| 　pSFC6 | 証金差引残前日比 |  |
| 　pSFD | 証金更新日 | YYYY/MM/DD |
| 　pSFD6 | 証金回転日数 |  |
| 　pSFF6 | 証金融資残 |  |
| 　pSFG6 | 証金融資前日比 |  |
| 　pSFKS | 速報確報ステータス | 1:速報<br>2:確報 |
| 　pSFL6 | 証金融資･新規 |  |
| 　pSFN6 | 証金差引残 |  |
| 　pSFP6 | 証金融資･返済 |  |
| 　pSFR6 | 貸借倍率 |  |
| 　pSFS6 | 証金貸株残 |  |
| 　pSSG6 | 証金貸株前日比 |  |
| 　pSSL6 | 証金貸株･新規 |  |
| 　pSSP6 | 証金貸株･返済 |  |

  
  

## 信用残情報問合取得

### 要求

```
{
 "sCLMID":"CLMMfdsGetShinyouZan",
 "sTargetIssueCode":"6501,7203",
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMMfdsGetShinyouZan |
| sTargetIssueCode | 対象銘柄コード | 取得したい銘柄コードをカンマ区切りで羅列<br>【注意１】参照<br> |

【注意】  
　応答項目中、値が「」（空文字列）は値が無い意味である。  
  
【注意１】  
　最大１２０銘柄まで指定可能、１２０超過分は無視。  

  

  
  

### 応答

```
{
 "sCLMID":"CLMMfdsGetShinyouZan",
 "aCLMMfdsShinyouZan":
 [
  {
   "sIssueCode":"6501",
   "pMBB3":"1632200",
   "pMBB6":"3691900",
   "pMBBQ":"5324100",
   "pMBC3":"-103700",
   "pMBC6":"-215900",
   "pMBCQ":"-319600",
   "pMBD":"2024/12/20",
   "pMBN3":"124600",
   "pMBN6":"445800",
   "pMBNQ":"570400",
   "pMBR3":"5.99",
   "pMBR6":"9.26",
   "pMBRQ":"7.93",
   "pMBS3":"272400",
   "pMBS6":"398700",
   "pMBSQ":"671100"
  },
   .
   .
   .
 ]
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMMfdsGetShinyouZan |
| aCLMMfdsShinyouZan | 取得リスト | 以下項目を配列で応答 |
| 　sIssueCode | 対象銘柄コード | 要求設定値 |
| 　pMBB3 | 信用残買残(一般) |  |
| 　pMBB6 | 信用残買残(制度) |  |
| 　pMBBQ | 信用残買残(合算) |  |
| 　pMBC3 | 信用残売残前週比(一般) |  |
| 　pMBC6 | 信用残売残前週比(制度) |  |
| 　pMBCQ | 信用残売残前週比(合算) |  |
| 　pMBD | 信用残日付 | YYYY/MM/DD |
| 　pMBN3 | 信用残買残前週比(一般) |  |
| 　pMBN6 | 信用残買残前週比(制度) |  |
| 　pMBNQ | 信用残買残前週比(合算) |  |
| 　pMBR3 | 信用倍率(一般) |  |
| 　pMBR6 | 信用倍率(制度) |  |
| 　pMBRQ | 信用倍率(合算) |  |
| 　pMBS3 | 信用残売残(一般) |  |
| 　pMBS6 | 信用残売残(制度) |  |
| 　pMBSQ | 信用残売残(合算) |  |

  
  

## 逆日歩情報問合取得

### 要求

```
{
 "sCLMID":"CLMMfdsGetHibuInfo",
 "sTargetIssueCode":"6501,7203",
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMMfdsGetHibuInfo |
| sTargetIssueCode | 対象銘柄コード | 取得したい銘柄コードをカンマ区切りで羅列<br>【注意１】参照<br> |

【注意】  
　応答項目中、値が「」（空文字列）は値が無い意味である。  
  
【注意１】  
　最大１２０銘柄まで指定可能、１２０超過分は無視。  

  

  
  

### 応答

```
{
 "sCLMID":"CLMMfdsGetHibuInfo",
 "aCLMMfdsHibuInfo":
 [
  {
   "sIssueCode":"6501",
   "pBWRQ":"0.05"
  },
   .
   .
   .
 ]
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMMfdsGetHibuInfo |
| aCLMMfdsHibuInfo | 取得リスト | 以下項目を配列で応答 |
| 　sIssueCode | 対象銘柄コード | 要求設定値 |
| 　pBWRQ | 逆日歩 |  |