認証機能（認証I/F）

## ログイン

### 要求

```
{
 "sCLMID":"CLMAuthLoginRequest",
 "sUserId":"login",
 "sPassword":"pswd"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMAuthLoginRequest |
| sUserId | ログインユーザー | e支店口座のログインＩＤ |
| sPassword | ログインパスワード | e支店口座のログインパスワード |

【注意】  
　アクセス方法は URL に「ｅ支店・ＡＰＩ専用ＵＲＬ/auth/?{引数}」で指定、  
　{引数}に JSON 文字列形式で要求を指定。  
　詳細は  
　　[ｅ支店・ＡＰＩ専用ＵＲＬ](#ComP1)  
　　[インタフェース概要](#ComP2)  
　　[ブラウザからの利用方法](#ComP3)  
　　[共通項目、認証機能](#ComP4)  
　参照。  
【注意】  
　要求または応答の項目順番については処理系により並べ替え操作されるため  
　JSON 仕様準拠とし保証（記載順番と一致）しない（しなくても問題ない）。  
　例：以下は同じ要求、または応答として処理する。  
　　{"項目A":"値A","項目B":"値B"}  
　　{"項目B":"値B","項目A":"値A"}  

  

  
  

### 応答

```
{
 "sCLMID":"CLMAuthLoginAck",
 "sResultCode":"0",
 "sResultText":"",
 "sZyoutoekiKazeiC":"1",
 "sSecondPasswordOmit":"1",
 "sLastLoginDate":"20231002075554",
 "sSogoKouzaKubun":"1",
 "sHogoAdukariKouzaKubun":"1",
 "sFurikaeKouzaKubun":"1",
 "sGaikokuKouzaKubun":"1",
 "sMRFKouzaKubun":"0",
 "sTokuteiKouzaKubunGenbutu":"2",
 "sTokuteiKouzaKubunSinyou":"2",
 "sTokuteiKouzaKubunTousin":"2",
 "sTokuteiHaitouKouzaKubun":"1",
 "sTokuteiKanriKouzaKubun":"0",
 "sSinyouKouzaKubun":"1",
 "sSakopKouzaKubun":"0",
 "sMMFKouzaKubun":"0",
 "sTyukokufKouzaKubun":"0",
 "sKawaseKouzaKubun":"0",
 "sHikazeiKouzaKubun":"0",
 "sKinsyouhouMidokuFlg":"0",
 "sUrlRequest":"https://dns-name/prefix_version/oxoxoxoxoxoxoxoxoxox/",
 "sUrlMaster":"https://dns-name/prefix_version/oxoxoxoxoxoxoxoxoxox/",
 "sUrlPrice":"https://dns-name/prefix_version/oxoxoxoxoxoxoxoxoxox/",
 "sUrlEvent":"https://dns-name/prefix_version/oxoxoxoxoxoxoxox/",
 "sUrlEventWebSocket":"wss://dns-name/prefix_version/oxoxoxoxoxoxoxox/",
 "sUpdateInformWebDocument":"20241001",
 "sUpdateInformAPISpecFunction":"20250531"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMAuthLoginAck |
| sResultCode | 結果コード | 業務処理．エラーコード<br>0:正常<br>上記以外は[結果コード、警告コード表](#sResultCode)参照<br> |
| sResultText | 結果テキスト | 「結果コード」に対応するテキスト<br>正常:""<br> |
| sZyoutoekiKazeiC | 譲渡益課税区分 | 1：特定<br>3：一般<br>5：NISA<br> |
| sSecondPasswordOmit | 暗証番号省略有無Ｃ | 0：無<br>※0：固定値とする。<br>　各注文入力において第二パスワードの入力が必須。<br>※ｅ支店・ＡＰＩ利用の際は、e支店Webサイトより<br>　\[お客様情報\]-\[設定情報\]-\[第二暗証番号\]から、<br>　暗証番号省略を無効に設定。<br> |
| sLastLoginDate | 最終ログイン日時 | YYYYMMDDHHMMSS<br>00000000000000<br> |
| sSogoKouzaKubun | 総合口座開設区分 | 0：未開設<br>1：開設<br> |
| sHogoAdukariKouzaKubun | 保護預り口座開設区分 | 0：未開設<br>1：開設<br> |
| sFurikaeKouzaKubun | 振替決済口座開設区分 | 0：未開設<br>1：開設<br> |
| sGaikokuKouzaKubun | 外国口座開設区分 | 0：未開設<br>1：開設<br> |
| sMRFKouzaKubun | ＭＲＦ口座開設区分 | 0：未開設<br>1：開設<br> |
| sTokuteiKouzaKubunGenbutu | 特定口座区分現物 | 0：一般<br>1：特定源泉徴収なし<br>2：特定源泉徴収あり<br> |
| sTokuteiKouzaKubunSinyou | 特定口座区分信用 | 0：一般<br>1：特定源泉徴収なし<br>2：特定源泉徴収あり<br> |
| sTokuteiKouzaKubunTousin | 特定口座区分投信 | 0：一般<br>1：特定源泉徴収なし<br>2：特定源泉徴収あり<br> |
| sTokuteiHaitouKouzaKubun | 配当特定口座区分 | 0：未開設<br>1：開設<br> |
| sTokuteiKanriKouzaKubun | 特定管理口座開設区分 | 0：未開設<br>1：開設<br> |
| sSinyouKouzaKubun | 信用取引口座開設区分 | 0：未開設<br>1：開設<br> |
| sSakopKouzaKubun | 先物ＯＰ口座開設区分 | 0：未開設<br>1：開設<br> |
| sMMFKouzaKubun | ＭＭＦ口座開設区分 | 0：未開設<br>1：開設<br> |
| sTyukokufKouzaKubun | 中国Ｆ口座開設区分 | 0：未開設<br>1：開設<br> |
| sKawaseKouzaKubun | 為替保証金口座開設区分 | 0：未開設<br>1：開設<br> |
| sHikazeiKouzaKubun | 非課税口座開設区分 | 0：未開設<br>1：開設<br>※ＮＩＳＡ口座の開設有無を示す。<br> |
| sKinsyouhouMidokuFlg | 金商法交付書面未読フラグ | 1：未読（標準Ｗｅｂを起動し書面確認実行必須）<br>0：既読<br>※未読の場合、ｅ支店・ＡＰＩは利用不可のため<br>　仮想ＵＲＬは発行されず""を設定。<br>※既読の場合、ｅ支店・ＡＰＩは利用可能となり<br>　仮想ＵＲＬを発行し設定。<br> |
| sUrlRequest | 仮想URL（REQUEST) | 業務機能　　（REQUEST I/F）仮想URL |
| sUrlMaster | 仮想URL（MASTER) | マスタ機能　（REQUEST I/F）仮想URL |
| sUrlPrice | 仮想URL（PRICE) | 時価情報機能（REQUEST I/F）仮想URL |
| sUrlEvent | 仮想URL（EVENT) | 注文約定通知（EVENT I/F）仮想URL |
| sUrlEventWebSocket | 仮想URL（EVENT-WebSocket) | 注文約定通知（EVENT I/F WebSocket版）仮想URL |
| sUpdateInformWebDocument | 交付書面更新予定日 | 標準Ｗｅｂの交付書面更新予定日決定後、該当日付を設定。<br>【注意】参照<br> |
| sUpdateInformAPISpecFunction | ｅ支店・ＡＰＩリリース予定日 | ｅ支店・ＡＰＩリリース予定日決定後、該当日付を設定。<br>【注意】参照<br> |

【注意】  
本項目は該当事象の予定日をログイン応答を利用し事前にお知らせするための項目です。  
お客様が開発されたプログラムでｅ支店・ＡＰＩを毎日ご利用頂いている方向けの仕組みで  
以下チェック  
「（予定日≧当日日付）ＡＮＤ（予定日！＝前回受信値（初回は空白として処理））」  
をプログラムに組み込むことで該当事象の予定日を自動検出することができます。  
  
交付書面更新予定日が更新された場合、予定日までに標準Ｗｅｂで書面確認を実施、  
ｅ支店・ＡＰＩリリース予定日が更新された場合、予定日までに  
ＨＰにて変更内容（運用関連事項の改定、インタフェースや機能の追加変更、  
バージョンアップや旧バージョンの廃止など）を確認し  
必要な対処、対応をお客様自身で講じることで、予定日以降もｅ支店・ＡＰＩを利用継続するための  
通知（をする仕組み）項目です。  
  
上記チェックが日々できるよう、予定日を過ぎても（次の予定日が決まるまで）同値を応答します。  
予定日は当日日付より前になることはありませんが、都合により当日日付（を含む）以降の範囲で  
予定日が前後に変わる場合があります。  

  

  
  

## ログアウト

### 要求

```
{
 "sCLMID":"CLMAuthLogoutRequest"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMAuthLogoutRequest |

  
  

### 応答

```
{
 "sCLMID":"CLMAuthLogoutAck",
 "sResultCode":"0",
 "sResultText":""
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMAuthLogoutAck |
| sResultCode | 結果コード | CLMAuthLoginAck.sResultCode 参照 |
| sResultText | 結果テキスト | CLMAuthLoginAck.sResultText 参照 |