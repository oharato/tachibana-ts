業務機能（REQUEST I/F）

## 株式新規注文

### 要求

```
{
 "sCLMID":"CLMKabuNewOrder",
 "sZyoutoekiKazeiC":"1",
 "sIssueCode":"8411",
 "sSizyouC":"00",
 "sBaibaiKubun":"3",
 "sCondition":"0",
 "sOrderPrice":"0",
 "sOrderSuryou":"100",
 "sGenkinShinyouKubun":"0",
 "sOrderExpireDay":"0",
 "sGyakusasiOrderType":"0",
 "sGyakusasiZyouken":"0",
 "sGyakusasiPrice":"*",
 "sTatebiType":"*",
 "sTategyokuZyoutoekiKazeiC":"*",
 "sSecondPassword":"pswd",
＊＊＊＊以下は信用返済（建日種類＝個別指定）時の返済建玉リスト、他取引時不要＊＊＊＊
 "aCLMKabuHensaiData":
 [
  {
   sTategyokuNumber:"999999",
   sTatebiZyuni:"1",
   sOrderSuryou:"100"
  }
 ]
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMKabuNewOrder |
| sZyoutoekiKazeiC | 譲渡益課税区分 | 1：特定<br>3：一般<br>5：NISA（一般NISAの売買は2023年まで可、2024年以降は売却のみ可）<br>6：N成長（2024年から取り扱い開始、NISA成長投資枠）<br> |
| sIssueCode | 銘柄コード | 例:6501 |
| sSizyouC | 市場 | 00：東証<br> |
| sBaibaiKubun | 売買区分 | 1：売<br>3：買<br>5：現渡<br>7：現引<br> |
| sCondition | 執行条件 | 0：指定なし<br>2：寄付<br>4：引け<br>6：不成<br> |
| sOrderPrice | 注文値段 | \*：指定なし<br>0：成行<br>上記以外は、注文値段<br> |
| sOrderSuryou | 注文株数 | 例:100 |
| sGenkinShinyouKubun | 現金信用区分 | 0：現物<br>2：新規(制度信用6ヶ月)<br>4：返済(制度信用6ヶ月)<br>6：新規(一般信用6ヶ月)<br>8：返済(一般信用6ヶ月)<br> |
| sOrderExpireDay | 注文期日 | 0：当日<br>上記以外は、注文期日(YYYYMMDD)\[10営業日迄\]<br> |
| sGyakusasiOrderType | 逆指値注文種別 | 0：通常<br>1：逆指値<br>2：通常＋逆指値<br> |
| sGyakusasiZyouken | 逆指値条件 | 0：指定なし<br>条件値段（トリガー価格）<br> |
| sGyakusasiPrice | 逆指値値段 | \*：指定なし<br>0：成行<br>上記以外は逆指値値段<br> |
| sTatebiType | 建日種類 | 信用返済時に指定する返済建玉順序種類指定<br>\*：指定なし（現物または新規）<br>1：個別指定<br>2：建日順<br>3：単価益順<br>4：単価損順<br> |
| sTategyokuZyoutoekiKazeiC | 建玉譲渡益課税区分 | 信用建玉における譲渡益課税区分（現引、現渡で使用）<br>\*：現引、現渡以外の取引<br>1：特定<br>3：一般<br> |
| sSecondPassword | 第二パスワード | 第二暗証番号（発注パスワード）<br> |
| aCLMKabuHensaiData | 返済リスト | 信用返済（建日種類＝個別指定）時の返済建玉リスト、他取引時不要<br>返済建玉リストとして以下３項目を配列指定する<br> |
| 　sTategyokuNumber | 新規建玉番号 | 信用建玉番号（CLMShinyouTategyokuList.sOrderTategyokuNumber） |
| 　sTatebiZyuni | 建日順位 | 約定時返済する返済リスト内順位（１から昇順） |
| 　sOrderSuryou | 注文数量 | 返済建玉株数 |

  
  

### 応答

```
{
 "sCLMID":"CLMKabuNewOrder",
 "sResultCode":"0",
 "sResultText":"",
 "sWarningCode":"0",
 "sWarningText":"",
 "sOrderNumber":"9000015",
 "sEigyouDay":"20221209",
 "sOrderUkewatasiKingaku":"140099",
 "sOrderTesuryou":"90",
 "sOrderSyouhizei":"9",
 "sKinri":"-",
 "sOrderDate":"20221209134803"
 }
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMKabuNewOrder |
| sResultCode | 結果コード | 業務処理．エラーコード<br>0：正常<br>上記以外は[結果コード、警告コード表](#sResultCode)参照<br> |
| sResultText | 結果テキスト | 「結果コード」に対応するテキスト<br>正常:""<br> |
| sWarningCode | 警告コード | 業務処理．ワーニングコード<br>0：正常<br>上記以外は[結果コード、警告コード表](#sResultCode)参照<br> |
| sWarningText | 警告テキスト | 「警告コード」に対応するテキスト<br>正常:""<br> |
| sOrderNumber | 注文番号 | 採番（注文番号＋営業日でユニーク） |
| sEigyouDay | 営業日 | YYYYMMDD |
| sOrderUkewatasiKingaku | 注文受渡金額 | 0～9999999999999999 |
| sOrderTesuryou | 注文手数料 | 0～9999999999999999 |
| sOrderSyouhizei | 注文消費税 | 0～9999999999999999 |
| sKinri | 金利 | メモリ上のシステム市場弁済別取扱条件<br>0～999.99999：買方金利<br>0～999.99999：売方金利<br>0～999.99999：買方金利（翌営業日）<br>0～999.99999：売方金利（翌営業日）<br>\-：現物取引場合<br> |
| sOrderDate | 注文日時 | YYYYMMDDHHMMSS |

  
  

### 例（各取引項目要求設定例）

|  |
| --- |
| 現物×買×成行×特定口座 |
| --- |
| 
```
{
 "sCLMID":"CLMKabuNewOrder",
 "sZyoutoekiKazeiC":"1",
 "sIssueCode":"6658",
 "sSizyouC":"00",
 "sBaibaiKubun":"3",
 "sCondition":"0",
 "sOrderPrice":"0",
 "sOrderSuryou":"100",
 "sGenkinShinyouKubun":"0",
 "sOrderExpireDay":"0",
 "sGyakusasiOrderType":"0",
 "sGyakusasiZyouken":"0",
 "sGyakusasiPrice":"*",
 "sTatebiType":"*",
 "sTategyokuZyoutoekiKazeiC":"*",
 "sSecondPassword":"pswd"
}
```

<br> |

  
  

|  |
| --- |
| 現物×売×指値×特定口座 |
| --- |
| 
```
{
 "sCLMID":"CLMKabuNewOrder",
 "sZyoutoekiKazeiC":"1",
 "sIssueCode":"6658",
 "sSizyouC":"00",
 "sBaibaiKubun":"1",
 "sCondition":"0",
 "sOrderPrice":"201",
 "sOrderSuryou":"100",
 "sGenkinShinyouKubun":"0",
 "sOrderExpireDay":"0",
 "sGyakusasiOrderType":"0",
 "sGyakusasiZyouken":"0",
 "sGyakusasiPrice":"*",
 "sTatebiType":"*",
 "sTategyokuZyoutoekiKazeiC":"*",
 "sSecondPassword":"pswd"
}
```

<br> |

  
  

|  |
| --- |
| 信用新規買<br>（制度信用×新規×買×成行×特定口座） |
| --- |
| 
```
{
 "sCLMID":"CLMKabuNewOrder",
 "sZyoutoekiKazeiC":"1",
 "sIssueCode":"3556",
 "sSizyouC":"00",
 "sBaibaiKubun":"3",
 "sCondition":"0",
 "sOrderPrice":"0",
 "sOrderSuryou":"100",
 "sGenkinShinyouKubun":"2",
 "sOrderExpireDay":"0",
 "sGyakusasiOrderType":"0",
 "sGyakusasiZyouken":"0",
 "sGyakusasiPrice":"*",
 "sTatebiType":"*",
 "sTategyokuZyoutoekiKazeiC":"*",
 "sSecondPassword":"pswd"
}
```

<br> |

  
  

|  |
| --- |
| 信用新規売<br>（制度信用×新規×売×成行×特定口座） |
| --- |
| 
```
{
 "sCLMID":"CLMKabuNewOrder",
 "sZyoutoekiKazeiC":"1",
 "sIssueCode":"3632",
 "sSizyouC":"00",
 "sBaibaiKubun":"1",
 "sCondition":"0",
 "sOrderPrice":"0",
 "sOrderSuryou":"100",
 "sGenkinShinyouKubun":"2",
 "sOrderExpireDay":"0",
 "sGyakusasiOrderType":"0",
 "sGyakusasiZyouken":"0",
 "sGyakusasiPrice":"*",
 "sTatebiType":"*",
 "sTategyokuZyoutoekiKazeiC":"*",
 "sSecondPassword":"pswd"
}
```

<br> |

  
  

|  |
| --- |
| 売建の買返済<br>（制度信用×返済×建日順×買×指値×特定口座） |
| --- |
| 
```
{
 "sCLMID":"CLMKabuNewOrder",
 "sZyoutoekiKazeiC":"1",
 "sIssueCode":"7921",
 "sSizyouC":"00",
 "sBaibaiKubun":"3",
 "sCondition":"0",
 "sOrderPrice":"2250",
 "sOrderSuryou":"200",
 "sGenkinShinyouKubun":"4",
 "sOrderExpireDay":"0",
 "sGyakusasiOrderType":"0",
 "sGyakusasiZyouken":"0",
 "sGyakusasiPrice":"*",
 "sTatebiType":"2",
 "sTategyokuZyoutoekiKazeiC":"*",
 "sSecondPassword":"pswd"
}
```

<br> |

  
  

|  |
| --- |
| 買建の売返済<br>（制度信用×返済×個別指定×売×指値×特定口座） |
| --- |
| 
```
{
 "sCLMID":"CLMKabuNewOrder",
 "sZyoutoekiKazeiC":"1",
 "sIssueCode":"4241",
 "sSizyouC":"00",
 "sBaibaiKubun":"1",
 "sCondition":"0",
 "sOrderPrice":"920",
 "sOrderSuryou":"200",
 "sGenkinShinyouKubun":"4",
 "sOrderExpireDay":"0",
 "sGyakusasiOrderType":"0",
 "sGyakusasiZyouken":"0",
 "sGyakusasiPrice":"*",
 "sTatebiType":"1",
 "sTategyokuZyoutoekiKazeiC":"*",
 "sSecondPassword":"pswd"
 "aCLMKabuHensaiData":
 [
  {
   sTategyokuNumber:"202007220000402",
   sTatebiZyuni:"1",
   sOrderSuryou:"100"
  },
  {
   sTategyokuNumber:"202007220001591",
   sTatebiZyuni:"2",
   sOrderSuryou:"100"
  }
 ]
}
```

<br> |

  
  

|  |
| --- |
| 買建の現引<br>（制度信用×返済×現引×特定口座） |
| --- |
| 
```
{
 "sCLMID":"CLMKabuNewOrder",
 "sZyoutoekiKazeiC":"1",
 "sIssueCode":"2926",
 "sSizyouC":"00",
 "sBaibaiKubun":"7",
 "sCondition":"0",
 "sOrderPrice":"*",
 "sOrderSuryou":"100",
 "sGenkinShinyouKubun":"4",
 "sOrderExpireDay":"0",
 "sGyakusasiOrderType":"0",
 "sGyakusasiZyouken":"0",
 "sGyakusasiPrice":"*",
 "sTatebiType":"1",
 "sTategyokuZyoutoekiKazeiC":"1",
 "sSecondPassword":"pswd",
 "aCLMKabuHensaiData":
 [
  {
   sTategyokuNumber:"202009080000001",
   sTatebiZyuni:"1",
   sOrderSuryou:"100"
  }
 ]
}
```

<br> |

  
  

|  |
| --- |
| 売建の現渡<br>（制度信用×返済×現渡×特定口座） |
| --- |
| 
```
{
 "sCLMID":"CLMKabuNewOrder",
 "sZyoutoekiKazeiC":"1",
 "sIssueCode":"2926",
 "sSizyouC":"00",
 "sBaibaiKubun":"5",
 "sCondition":"0",
 "sOrderPrice":"*",
 "sOrderSuryou":"100",
 "sGenkinShinyouKubun":"4",
 "sOrderExpireDay":"0",
 "sGyakusasiOrderType":"0",
 "sGyakusasiZyouken":"0",
 "sGyakusasiPrice":"*",
 "sTatebiType":"1",
 "sTategyokuZyoutoekiKazeiC":"1",
 "sSecondPassword":"pswd",
 "aCLMKabuHensaiData":
 [
  {
   sTategyokuNumber:"202009090000009",
   sTatebiZyuni:"1",
   sOrderSuryou:"100"
  }
 ]
}
```

<br> |

  
  

|  |
| --- |
| 逆指値注文<br>（現物×買×逆指値(460円以上になったら、455円で注文)） |
| --- |
| 
```
{
 "sCLMID":"CLMKabuNewOrder",
 "sZyoutoekiKazeiC":"1",
 "sIssueCode":"3632",
 "sSizyouC":"00",
 "sBaibaiKubun":"3",
 "sCondition":"0",
 "sOrderPrice":"*",
 "sOrderSuryou":"100",
 "sGenkinShinyouKubun":"0",
 "sOrderExpireDay":"0",
 "sGyakusasiOrderType":"1",
 "sGyakusasiZyouken":"460",
 "sGyakusasiPrice":"455",
 "sTatebiType":"*",
 "sTategyokuZyoutoekiKazeiC":"*",
 "sSecondPassword":"pswd"
}
```

<br>

【注意】<br>　逆指値条件を満たすまでは、注文は市場に出ません。

 |

  
  

|  |
| --- |
| 通常＋逆指値注文<br>（現物×買×指値(970円)で注文）<br>（974円以上になったら、972円で注文に変更） |
| --- |
| 
```
{
 "sCLMID":"CLMKabuNewOrder",
 "sZyoutoekiKazeiC":"1",
 "sIssueCode":"3668",
 "sSizyouC":"00",
 "sBaibaiKubun":"3",
 "sCondition":"0",
 "sOrderPrice":"970",
 "sOrderSuryou":"100",
 "sGenkinShinyouKubun":"0",
 "sOrderExpireDay":"0",
 "sGyakusasiOrderType":"2",
 "sGyakusasiZyouken":"974",
 "sGyakusasiPrice":"972",
 "sTatebiType":"*",
 "sTategyokuZyoutoekiKazeiC":"*",
 "sSecondPassword":"pswd"
}
```

<br> |

  
  

## 株式訂正注文

### 要求

```
{
 "sCLMID":"CLMKabuCorrectOrder",
 "sOrderNumber":"9000015",
 "sEigyouDay":"20221209",
 "sCondition":"0",
 "sOrderPrice":"0",
 "sOrderSuryou":"*",
 "sOrderExpireDay":"*",
 "sGyakusasiZyouken":"*",
 "sGyakusasiPrice":"*",
 "sSecondPassword":"pswd"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMKabuCorrectOrder |
| sOrderNumber | 注文番号 | CLMKabuNewOrder.sOrderNumber |
| sEigyouDay | 営業日 | CLMKabuNewOrder.sEigyouDay |
| sCondition | 執行条件 | \*：変更なし<br>0：指定なし<br>2：寄付<br>4：引け<br>6：不成<br> |
| sOrderPrice | 注文値段 | \*：変更なし<br>0：成行に変更<br>訂正注文値段：指値を変更<br> |
| sOrderSuryou | 注文数量 | \*：変更なし<br>訂正数量：数量を変更（増株不可）<br>※訂正数量には、内出来を含んだ数量を指定<br> |
| sOrderExpireDay | 注文期日 | \*：変更なし<br>0：当日<br>変更注文期日日(YYYYMMDD)\[10営業日迄\]<br> |
| sGyakusasiZyouken | 逆指値条件 | \*：変更なし<br>0：成行に変更<br>逆指値条件：逆指値条件を変更<br> |
| sGyakusasiPrice | 逆指値注文値段 | \*：変更なし<br>0：成行に変更<br>逆指値注文値段：逆指値注文値段を変更<br> |
| sSecondPassword | 第二パスワード | 第二暗証番号（発注パスワード）<br> |

  
  

### 応答

```
{
 "sCLMID":"CLMKabuCorrectOrder",
 "sResultCode":"0",
 "sResultText":""
 "sOrderNumber":"9000015",
 "sEigyouDay":"20221209",
 "sOrderUkewatasiKingaku":"140099",
 "sOrderTesuryou":"90",
 "sOrderSyouhizei":"9",
 "sOrderDate":"20221209134803"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMKabuCorrectOrder |
| sResultCode | 結果コード | CLMKabuNewOrder.sResultCode 参照 |
| sResultText | 結果テキスト | CLMKabuNewOrder.sResultText 参照 |
| sOrderNumber | 注文番号 | 要求設定値 |
| sEigyouDay | 営業日 | 要求設定値 |
| sOrderUkewatasiKingaku | 注文受渡金額 | 0～9999999999999999 |
| sOrderTesuryou | 注文手数料 | 0～9999999999999999 |
| sOrderSyouhizei | 注文消費税 | 0～9999999999999999 |
| sOrderDate | 注文日時 | YYYYMMDDHHMMSS |

  
  

### 例（各取引項目要求設定例）

|  |
| --- |
| 値段訂正<br>（指→成） |
| --- |
| 
```
{
 "sCLMID":"CLMKabuCorrectOrder",
 "sOrderNumber":"27003158",
 "sEigyouDay":"20200727",
 "sCondition":"*",
 "sOrderPrice":"0",
 "sOrderSuryou":"*",
 "sOrderExpireDay":"*",
 "sGyakusasiZyouken":"*",
 "sGyakusasiPrice":"*",
 "sSecondPassword":"pswd"
}
```

<br> |

  
  

|  |
| --- |
| 数量訂正<br>（300株→200株） |
| --- |
| 
```
{
 "sCLMID":"CLMKabuCorrectOrder",
 "sOrderNumber":"27003164",
 "sEigyouDay":"20200727",
 "sCondition":"*",
 "sOrderPrice":"*",
 "sOrderSuryou":"200",
 "sOrderExpireDay":"*",
 "sGyakusasiZyouken":"*",
 "sGyakusasiPrice":"*",
 "sSecondPassword":"pswd"
}
```

<br>

【注意】<br>　増株訂正はできません。

 |

  
  

|  |
| --- |
| 値段＋数量訂正<br>（440円→430円、300株→200株） |
| --- |
| 
```
{
 "sCLMID":"CLMKabuCorrectOrder",
 "sOrderNumber":"30000007",
 "sEigyouDay":"20200727",
 "sCondition":"*",
 "sOrderPrice":"430",
 "sOrderSuryou":"200",
 "sOrderExpireDay":"*",
 "sGyakusasiZyouken":"*",
 "sGyakusasiPrice":"*",
 "sSecondPassword":"pswd"
}
```

<br>

【注意】<br>　増株訂正はできません。

 |

  
  

|  |
| --- |
| 逆指値条件＆逆指値訂正<br>（460円以上→470円以上、指→成） |
| --- |
| 
```
{
 "sCLMID":"CLMKabuCorrectOrder",
 "sOrderNumber":"27003170",
 "sEigyouDay":"20200727",
 "sCondition":"*",
 "sOrderPrice":"0",
 "sOrderSuryou":"*",
 "sOrderExpireDay":"*",
 "sGyakusasiZyouken":"470",
 "sGyakusasiPrice":"0",
 "sSecondPassword":"pswd"
}
```

<br>

【注意】<br>　逆指値条件を満たした後は<br>　逆指値条件、逆指値値段の訂正はできません。<br>　通常の値段訂正を行ってください。<br>

 |

  
  

## 株式取消注文

### 要求

```
{
 "sCLMID":"CLMKabuCancelOrder",
 "sOrderNumber":"30000007",
 "sEigyouDay":"20200727",
 "sSecondPassword":"pswd"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMKabuCancelOrder |
| sOrderNumber | 注文番号 | CLMKabuNewOrder.sOrderNumber |
| sEigyouDay | 営業日 | CLMKabuNewOrder.sEigyouDay |
| sSecondPassword | 第二パスワード | 第二暗証番号（発注パスワード）<br> |

  
  

### 応答

```
{
 "sCLMID":"CLMKabuCancelOrder",
 "sResultCode":"0",
 "sResultText":""
 "sOrderNumber":"30000007",
 "sEigyouDay":"20200727",
 "sOrderUkewatasiKingaku":"140099",
 "sOrderDate":"20221209134803"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMKabuCancelOrder |
| sResultCode | 結果コード | CLMKabuNewOrder.sResultCode 参照 |
| sResultText | 結果テキスト | CLMKabuNewOrder.sResultText 参照 |
| sOrderNumber | 注文番号 | 要求設定値 |
| sEigyouDay | 営業日 | 要求設定値 |
| sOrderUkewatasiKingaku | 注文受渡金額 | 0～9999999999999999 |
| sOrderDate | 注文日時 | YYYYMMDDHHMMSS |

  
  

## 株式一括取消

### 要求

```
{
 "sCLMID":"CLMKabuCancelOrderAll",
 "sSecondPassword":"pswd"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMKabuCancelOrderAll |
| sSecondPassword | 第二パスワード | 第二暗証番号（発注パスワード）<br> |

  
  

### 応答

```
{
 "sCLMID":"CLMKabuCancelOrderAll",
 "sResultCode":"0",
 "sResultText":""
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMKabuCancelOrderAll |
| sResultCode | 結果コード | CLMKabuNewOrder.sResultCode 参照 |
| sResultText | 結果テキスト | CLMKabuNewOrder.sResultText 参照 |

  
  

## 現物保有銘柄一覧

### 要求

```
{
 "sCLMID":"CLMGenbutuKabuList",
 "sIssueCode":"7201"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMGenbutuKabuList |
| sIssueCode | 銘柄コード | 指定あり：指定１銘柄のリスト取得（例:"7201"）<br>指定なし：全保有銘柄のリスト取得（例:""）<br> |

【注意】  
　各合計値（リスト外項目）と銘柄個別値（リスト内項目）を応答する。  
　リスト外項目は銘柄コードの指定に依存しない。  

  

  
  

### 応答

```
{
 "sCLMID":"CLMGenbutuKabuList",
 "sResultCode":"0",
 "sResultText":"",
 "sWarningCode":"0",
 "sWarningText":"",
 "sIssueCode":"7201",
 "sIppanGaisanHyoukagakuGoukei":"0",
 "sIppanGaisanHyoukaSonekiGoukei":"0",
 "sNisaGaisanHyoukagakuGoukei":"0",
 "sNisaGaisanHyoukaSonekiGoukei":"0",
 "sNseityouGaisanHyoukagakuGoukei":"0",
 "sNseityouGaisanHyoukaSonekiGoukei":"0",
 "sTokuteiGaisanHyoukagakuGoukei":"8315050",
 "sTokuteiGaisanHyoukaSonekiGoukei":"-810050",
 "sTotalGaisanHyoukagakuGoukei":"8315050",
 "sTotalGaisanHyoukaSonekiGoukei":"-810050",
 "aGenbutuKabuList":
 [
  {
   "sUriOrderWarningCode":"0",
   "sUriOrderWarningText":"",
   "sUriOrderIssueCode":"7201",
   "sUriOrderZyoutoekiKazeiC":"1",
   "sUriOrderZanKabuSuryou":"4200",
   "sUriOrderUritukeKanouSuryou":"4200",
   "sUriOrderGaisanBokaTanka":"727.0000",
   "sUriOrderHyoukaTanka":"598.0000",
   "sUriOrderGaisanHyoukagaku":"2511600",
   "sUriOrderGaisanHyoukaSoneki":"-541800",
   "sUriOrderGaisanHyoukaSonekiRitu":"-17.74",
   "sSyuzituOwarine":"0",
   "sZenzituHi":"0",
   "sZenzituHiPer":"0",
   "sUpDownFlag":"06",
   "sNissyoukinKasikabuZan":"0"
  }
 ]
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMGenbutuKabuList |
| sResultCode | 結果コード | CLMKabuNewOrder.sResultCode 参照 |
| sResultText | 結果テキスト | CLMKabuNewOrder.sResultText 参照 |
| sWarningCode | 警告コード | CLMKabuNewOrder.sWarningCode 参照 |
| sWarningTexts | 警告テキスト | CLMKabuNewOrder.sWarningTexts 参照 |
| sIssueCode | 銘柄コード | 要求設定値 |
| sIppanGaisanHyoukagakuGoukei | 概算評価額合計　(一般口座残高) | 0～9999999999999999 |
| sIppanGaisanHyoukaSonekiGoukei | 概算評価損益合計(一般口座残高) | \-999999999999999～9999999999999999 |
| sNisaGaisanHyoukagakuGoukei | 概算評価額合計　(NISA口座残高) | 0～9999999999999999 |
| sNisaGaisanHyoukaSonekiGoukei | 概算評価損益合計(NISA口座残高) | \-999999999999999～9999999999999999 |
| sNseityouGaisanHyoukagakuGoukei | 概算評価額合計　(N成長口座残高) | 0～9999999999999999 |
| sNseityouGaisanHyoukaSonekiGoukei | 概算評価損益合計(N成長口座残高) | \-999999999999999～9999999999999999 |
| sTokuteiGaisanHyoukagakuGoukei | 概算評価額合計　(特定口座残高) | 0～9999999999999999 |
| sTokuteiGaisanHyoukaSonekiGoukei | 概算評価損益合計(特定口座残高) | \-999999999999999～9999999999999999 |
| sTotalGaisanHyoukagakuGoukei | 概算評価額合計　(残高合計) | 0～9999999999999999 |
| sTotalGaisanHyoukaSonekiGoukei | 概算評価損益合計(残高合計) | 0～9999999999999999 |
| aGenbutuKabuList | 現物保有リスト | 以下項目を配列で応答、情報が無い場合は"" |
| 　sUriOrderWarningCode | 警告コード | CLMKabuNewOrder.sWarningCode 参照 |
| 　sUriOrderWarningText | 警告テキスト | CLMKabuNewOrder.sWarningTexts 参照 |
| 　sUriOrderIssueCode | 銘柄コード | 保有銘柄コード |
| 　sUriOrderZyoutoekiKazeiC | 譲渡益課税区分 | CLMKabuNewOrder.sZyoutoekiKazeiC 参照 |
| 　sUriOrderZanKabuSuryou | 残高株数 | 0～9999999999999 |
| 　sUriOrderUritukeKanouSuryou | 売付可能株数 | 0～9999999999999 |
| 　sUriOrderGaisanBokaTanka | 概算簿価単価 | 0.0000～999999999.9999 |

| 　sUriOrderHyoukaTanka | 評価単価 | 0.0000～999999999.9999 |
| 　sUriOrderGaisanHyoukagaku | 評価金額 | 0～9999999999999999 |

| 　sUriOrderGaisanHyoukaSoneki | 評価損益 | \-999999999999999～9999999999999999 |
| 　sUriOrderGaisanHyoukaSonekiRitu | 評価損益率(%) | \-999999999.99～9999999999.99 |
| 　sSyuzituOwarine | 前日終値 | 0.0000～999999999.9999<br>該当値取得不可時:""<br> |
| 　sZenzituHi | 前日比 | \-9999999.9999～99999999.9999<br>該当値取得不可時:""<br> |
| 　sZenzituHiPer | 前日比(%) | \-999.99～999.99<br>該当値取得不可時:""<br> |
| 　sUpDownFlag | 騰落率Flag(%) | 以下フラグ値を設定<br>01：+5.01 以上<br>02：+3.01 ～+5.00<br>03：+2.01 ～+3.00<br>04：+1.01 ～+2.00<br>05：+0.01 ～+1.00<br>06：0 変化なし<br>07：-0.01 ～-1.00<br>08：-1.01 ～-2.00<br>09：-2.01 ～-3.00<br>10：-3.01 ～-5.00<br>11：-5.01 以下<br>前日比(%)取得不可時:""<br> |
| 　sNissyoukinKasikabuZan | 証金貸株残 | 0～9999999999999<br>該当値取得不可時:""<br> |

  
  

## 信用建玉一覧

### 要求

```
{
 "sCLMID":"CLMShinyouTategyokuList",
 "sIssueCode":"7201"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMShinyouTategyokuList |
| sIssueCode | 銘柄コード | 指定あり：指定１銘柄のリスト取得（例:"7201"）<br>指定なし：全保有銘柄のリスト取得（例:""）<br> |

【注意】  
　各合計値（リスト外項目）と銘柄個別値（リスト内項目）を応答する。  
　リスト外項目は銘柄コードの指定に依存しない。  

  

  
  

### 応答

```
{
 "sCLMID":"CLMShinyouTategyokuList",
 "sResultCode":"0",
 "sResultText":"",
 "sWarningCode":"0",
 "sWarningText":"",
 "sIssueCode":"7201",
 "sUritateDaikin":"0",
 "sKaitateDaikin":"70000",
 "sTotalDaikin":"70000",
 "sHyoukaSonekiGoukeiUridate":"0",
 "sHyoukaSonekiGoukeiKaidate":"-7783",
 "sTokuteiHyoukaSonekiGoukei":"-7783",
 "sTotalHyoukaSonekiGoukei":"-7783",
 "sIppanHyoukaSonekiGoukei":"0",
 "aShinyouTategyokuList":
 [
  {
   "sOrderWarningCode":"0",
   "sOrderWarningText":"",
   "sOrderTategyokuNumber":"202310160003492",
   "sOrderIssueCode":"7201",
   "sOrderSizyouC":"00",
   "sOrderBaibaiKubun":"3",
   "sOrderBensaiKubun":"26",
   "sOrderZyoutoekiKazeiC":"1",
   "sOrderTategyokuSuryou":"100",
   "sOrderTategyokuTanka":"700.0000",
   "sOrderHyoukaTanka":"622.2000",
   "sOrderGaisanHyoukaSoneki":"-7783",
   "sOrderGaisanHyoukaSonekiRitu":"-11.11",
   "sTategyokuDaikin":"70000",
   "sOrderTateTesuryou":"0",
   "sOrderZyunHibu":"3",
   "sOrderGyakuhibu":"0",
   "sOrderKakikaeryou":"0",
   "sOrderKanrihi":"0",
   "sOrderKasikaburyou":"0",
   "sOrderSonota":"0",
   "sOrderTategyokuDay":"20231016",
   "sOrderTategyokuKizituDay":"20240415",
   "sTategyokuSuryou":"100",
   "sOrderYakuzyouHensaiKabusu":"0",
   "sOrderGenbikiGenwatasiKabusu":"0",
   "sOrderOrderSuryou":"0",
   "sOrderHensaiKanouSuryou":"100",
   "sSyuzituOwarine":"",
   "sZenzituHi":"",
   "sZenzituHiPer":"",
   "sUpDownFlag":""
  }
 ]
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMShinyouTategyokuList |
| sResultCode | 結果コード | CLMKabuNewOrder.sResultCode 参照 |
| sResultText | 結果テキスト | CLMKabuNewOrder.sResultText 参照 |
| sWarningCode | 警告コード | CLMKabuNewOrder.sWarningCode 参照 |
| sWarningTexts | 警告テキスト | CLMKabuNewOrder.sWarningTexts 参照 |
| sIssueCode | 銘柄コード | 要求設定値 |
| sUritateDaikin | 売建代金合計 | 0～9999999999999999 |
| sKaitateDaikin | 買建代金合計 | 0～9999999999999999 |
| sTotalDaikin | 総代金合計 | 0～9999999999999999 |
| sHyoukaSonekiGoukeiUridate | 評価損益合計\_売建 | \-999999999999999～9999999999999999 |
| sHyoukaSonekiGoukeiKaidate | 評価損益合計\_買建 | \-999999999999999～9999999999999999 |
| sTotalHyoukaSonekiGoukei | 総評価損益合計 | \-999999999999999～9999999999999999 |
| sTokuteiHyoukaSonekiGoukei | 特定口座残高評価損益合計 | \-999999999999999～9999999999999999 |
| sIppanHyoukaSonekiGoukei | 一般口座残高評価損益合計 | \-999999999999999～9999999999999999 |
| aShinyouTategyokuList | 信用建玉リスト | 以下項目を配列で応答、情報が無い場合は"" |
| 　sOrderWarningCode | 警告コード | CLMKabuNewOrder.sWarningCode 参照 |
| 　sOrderWarningText | 警告テキスト | CLMKabuNewOrder.sWarningTexts 参照 |
| 　sOrderTategyokuNumber | 建玉番号 | 保有建玉番号 |
| 　sOrderIssueCode | 銘柄コード | 保有銘柄コード |
| 　sOrderSizyouC | 市場 | 00：東証 |
| 　sOrderBaibaiKubun | 売買区分 | CLMKabuNewOrder.sBaibaiKubun 参照 |
| 　sOrderBensaiKubun | 弁済区分 | 00：なし<br>26：制度信用6ヶ月<br>29：制度信用無期限<br>36：一般信用6ヶ月<br>39：一般信用無期限<br> |
| 　sOrderZyoutoekiKazeiC | 譲渡益課税区分 | 1：特定<br>3：一般<br>5：NISA<br>9：法人<br> |
| 　sOrderTategyokuSuryou | 建株数 | 0～9999999999999 |
| 　sOrderTategyokuTanka | 建単価 | 0.0000～999999999.9999 |
| 　sOrderHyoukaTanka | 評価単価 | 0.0000～999999999.9999 |
| 　sOrderGaisanHyoukaSoneki | 評価損益 | \-999999999999999～9999999999999999 |
| 　sOrderGaisanHyoukaSonekiRitu | 評価損益率(%) | \-999999999.99～9999999999.99 |
| 　sTategyokuDaikin | 建玉代金 | 0～9999999999999999 |
| 　sOrderTateTesuryou | 建手数料 | 0～9999999999999999 |
| 　sOrderZyunHibu | 順日歩 | 0～9999999999999999 |
| 　sOrderGyakuhibu | 逆日歩 | 0～9999999999999999 |
| 　sOrderKakikaeryou | 書換料 | 0～9999999999999999 |
| 　sOrderKanrihi | 管理費 | 0～9999999999999999 |
| 　sOrderKasikaburyou | 貸株料 | 0～9999999999999999 |
| 　sOrderSonota | その他 | 0～9999999999999999 |
| 　sOrderTategyokuDay | 建日 | YYYYMMDD<br>00000000<br> |
| 　sOrderTategyokuKizituDay | 建玉期日日 | YYYYMMDD<br>00000000：無期限<br> |
| 　sTategyokuSuryou | 建玉数量 | 0～9999999999999 |
| 　sOrderYakuzyouHensaiKabusu | 約定返済株数 | 0～9999999999999 |
| 　sOrderGenbikiGenwatasiKabusu | 現引現渡株数 | 0～9999999999999 |
| 　sOrderOrderSuryou | 注文中数量 | 0～9999999999999 |
| 　sOrderHensaiKanouSuryou | 返済可能数量 | 0～9999999999999 |
| 　sSyuzituOwarine | 前日終値 | 0.0000～999999999.9999<br>該当値取得不可時:""<br> |
| 　sZenzituHi | 前日比 | \-9999999.9999～99999999.9999<br>該当値取得不可時:""<br> |
| 　sZenzituHiPer | 前日比(%) | \-999.99～999.99<br>該当値取得不可時:""<br> |
| 　sUpDownFlag | 騰落率Flag(%) | 以下フラグ値を設定<br>01：+5.01 以上<br>02：+3.01 ～+5.00<br>03：+2.01 ～+3.00<br>04：+1.01 ～+2.00<br>05：+0.01 ～+1.00<br>06：0 変化なし<br>07：-0.01 ～-1.00<br>08：-1.01 ～-2.00<br>09：-2.01 ～-3.00<br>10：-3.01 ～-5.00<br>11：-5.01 以下<br>前日比(%)取得不可時:""<br> |

  
  

## 買余力

### 要求

```
{
 "sCLMID":"CLMZanKaiKanougaku",
 "sIssueCode":"",
 "sSizyouC":""
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMZanKaiKanougaku |
| sIssueCode | 銘柄コード | 未使用 |
| sSizyouC | 市場 | 未使用 |

【注意】  
　要求項目の銘柄コード、市場は不要です。  
　ただし応答項目は影響を考慮し残してあります。  

  

  
  

### 応答

```
{
 "sCLMID":"CLMZanKaiKanougaku",
 "sResultCode":"0",
 "sResultText":"",
 "sWarningCode":"0",
 "sWarningText":"",
 "sIssueCode":"",
 "sSizyouC":"",
 "sSummaryUpdate":"202312311100",
 "sSummaryGenkabuKaituke":"1000000",
 "sSummaryNseityouTousiKanougaku":"0",
 "sHusokukinHasseiFlg":"0"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMZanKaiKanougaku |
| sResultCode | 結果コード | CLMKabuNewOrder.sResultCode 参照 |
| sResultText | 結果テキスト | CLMKabuNewOrder.sResultText 参照 |
| sWarningCode | 警告コード | CLMKabuNewOrder.sWarningCode 参照 |
| sWarningTexts | 警告テキスト | CLMKabuNewOrder.sWarningTexts 参照 |
| sIssueCode | 銘柄コード | 要求設定値 |
| sSizyouC | 市場 | 要求設定値 |
| sSummaryUpdate | 更新日時 | YYYYMMDDHHMM |
| sSummaryGenkabuKaituke | 株式現物買付可能額 | 0～9999999999999999 |
| sSummaryNseityouTousiKanougaku | NISA成長投資可能額 | 0～9999999999999999 |
| sHusokukinHasseiFlg | 不足金発生フラグ | 0：未発生<br>1：発生<br> |

  
  

## 建余力＆本日維持率

### 要求

```
{
 "sCLMID":"CLMZanShinkiKanoIjiritu",
 "sIssueCode":"",
 "sSizyouC":""
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMZanShinkiKanoIjiritu |
| sIssueCode | 銘柄コード | 未使用 |
| sSizyouC | 市場 | 未使用 |

【注意】  
　要求項目の銘柄コード、市場は不要です。  
　ただし応答項目は影響を考慮し残してあります。  

  

  
  

### 応答

```
{
 "sCLMID":"CLMZanShinkiKanoIjiritu",
 "sResultCode":"0",
 "sResultText":"",
 "sWarningCode":"0",
 "sWarningText":"",
 "sIssueCode":"",
 "sSizyouC":"",
 "sSummaryUpdate":"202312311100",
 "sSummarySinyouSinkidate":"1000000",
 "sItakuhosyoukin":"0.00",
 "sOisyouKakuteiFlg":"0"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMZanShinkiKanoIjiritu |
| sResultCode | 結果コード | CLMKabuNewOrder.sResultCode 参照 |
| sResultText | 結果テキスト | CLMKabuNewOrder.sResultText 参照 |
| sWarningCode | 警告コード | CLMKabuNewOrder.sWarningCode 参照 |
| sWarningTexts | 警告テキスト | CLMKabuNewOrder.sWarningTexts 参照 |
| sIssueCode | 銘柄コード | 要求設定値 |
| sSizyouC | 市場 | 要求設定値 |
| sSummaryUpdate | 更新日時 | YYYYMMDDHHMM |
| sSummarySinyouSinkidate | 信用新規建可能額 | 0～9999999999999999 |
| sItakuhosyoukin | 委託保証金率(%) | 0.00～9999999999.99 |
| sOisyouKakuteiFlg | 追証フラグ | 0：未確定<br>1：確定<br> |

  
  

## 売却可能数量

### 要求

```
{
 "sCLMID":"CLMZanUriKanousuu",
 "sIssueCode":"6501"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMZanUriKanousuu |
| sIssueCode | 銘柄コード | 例:6501 |

  
  

### 応答

```
{
 "sCLMID":"CLMZanUriKanousuu",
 "sResultCode":"0",
 "sResultText":"",
 "sWarningCode":"0",
 "sWarningText":"",
 "sIssueCode":"6501",
 "sSummaryUpdate":"202312311100",
 "sZanKabuSuryouUriKanouIppan":"1000000",
 "sZanKabuSuryouUriKanouTokutei":"0",
 "sZanKabuSuryouUriKanouNisa":"0",
 "sZanKabuSuryouUriKanouNseityou":"0",
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMZanUriKanousuu |
| sResultCode | 結果コード | CLMKabuNewOrder.sResultCode 参照 |
| sResultText | 結果テキスト | CLMKabuNewOrder.sResultText 参照 |
| sWarningCode | 警告コード | CLMKabuNewOrder.sWarningCode 参照 |
| sWarningTexts | 警告テキスト | CLMKabuNewOrder.sWarningTexts 参照 |
| sIssueCode | 銘柄コード | 要求設定値 |
| sSummaryUpdate | 更新日時 | YYYYMMDDHHMM |
| sZanKabuSuryouUriKanouIppan | 売付可能株数(一般) | 0～9999999999999 |
| sZanKabuSuryouUriKanouTokutei | 売付可能株数(特定) | 0～9999999999999 |
| sZanKabuSuryouUriKanouNisa | 売付可能株数(NISA) | 0～9999999999999 |
| sZanKabuSuryouUriKanouNseityou | 売付可能株数(N成長) | 0～9999999999999 |

  
  

## 注文一覧

### 要求

```
{
 "sCLMID":"CLMOrderList",
＊＊＊＊以下は任意指定項目、指定項目をＡＮＤ条件で検索＊＊＊＊
 "sIssueCode":"8411",
 "sSikkouDay":"",
 "sOrderSyoukaiStatus":""
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMOrderList |
| sIssueCode | 銘柄コード | 指定あり：指定１銘柄のリスト取得（例:"8411"）<br>指定なし：全保有銘柄のリスト取得（例:""）<br> |
| sSikkouDay | 注文執行予定日<br>（営業日） | CLMKabuNewOrder.sEigyouDay 参照<br>指定あり：指定１営業日のリスト取得（例:"20231018"）<br>指定なし：全保有営業日のリスト取得（例:""）<br> |
| sOrderSyoukaiStatus | 注文照会状態 | ""：指定なし<br>1：未約定<br>2：全部約定<br>3：一部約定<br>4：訂正取消(可能な注文）<br>5：未約定+一部約定<br>指定あり：指定１状態のリスト取得（例:"2"）<br>指定なし：全保有状態のリスト取得（例:""）<br> |

【注意】  
　要求項目（sCLMID 以外）は任意指定（ＡＮＤ条件）項目で、  
　指定項目値該当情報をリストとして応答する。  
　注文執行予定日（営業日）は夕方の日替処理（で翌営業日に変更）以降、  
　その前後（繰越前、繰越後）の情報取得に使用する。  
　過去の注文情報が取得できる訳ではないので注意されたい。  

  

  
  

### 応答

```
{
 "sCLMID":"CLMOrderList",
 "sResultCode":"0",
 "sResultText":"",
 "sWarningCode":"0",
 "sWarningText":"",
 "sIssueCode":"8411",
 "sOrderSyoukaiStatus":"",
 "sSikkouDay":"",
 "aOrderList":
 [
  {
   "sOrderWarningCode":"0",
   "sOrderWarningText":"",
   "sOrderOrderNumber":"18000002",
   "sOrderIssueCode":"8411",
   "sOrderSizyouC":"00",
   "sOrderZyoutoekiKazeiC":"1",
   "sGenkinSinyouKubun":"0",
   "sOrderBensaiKubun":"00",
   "sOrderBaibaiKubun":"3",
   "sOrderOrderSuryou":"100",
   "sOrderCurrentSuryou":"0",
   "sOrderOrderPrice":"2300.0000",
   "sOrderCondition":"0",
   "sOrderOrderPriceKubun":"2",
   "sOrderGyakusasiOrderType":"0",
   "sOrderGyakusasiZyouken":"0.0000",
   "sOrderGyakusasiKubun":" ",
   "sOrderGyakusasiPrice":"0.0000",
   "sOrderTriggerType":"0",
   "sOrderTatebiType":" ",
   "sOrderZougen":"",
   "sOrderYakuzyouSuryo":"100",
   "sOrderYakuzyouPrice":"2300.0000",
   "sOrderUtidekiKbn":" ",
   "sOrderSikkouDay":"20231018",
   "sOrderStatusCode":"10",
   "sOrderStatus":"全部約定",
   "sOrderYakuzyouStatus":"2",
   "sOrderOrderDateTime":"20231018091407",
   "sOrderOrderExpireDay":"20231031",
   "sOrderKurikosiOrderFlg":"0",
   "sOrderCorrectCancelKahiFlg":"1",
   "sGaisanDaikin":"230187"
  }
 ]
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMOrderList |
| sResultCode | 結果コード | CLMKabuNewOrder.sResultCode 参照 |
| sResultText | 結果テキスト | CLMKabuNewOrder.sResultText 参照 |
| sWarningCode | 警告コード | CLMKabuNewOrder.sWarningCode 参照 |
| sWarningTexts | 警告テキスト | CLMKabuNewOrder.sWarningTexts 参照 |
| sIssueCode | 銘柄コード | 要求設定値 |
| sSikkouDay | 注文執行予定日 | 要求設定値 |
| sOrderSyoukaiStatus | 注文照会状態 | 要求設定値 |
| aOrderList | 注文リスト | 以下項目を配列で応答、情報が無い場合は"" |
| 　sOrderWarningCode | 警告コード | CLMKabuNewOrder.sWarningCode 参照 |
| 　sOrderWarningText | 警告テキスト | CLMKabuNewOrder.sWarningTexts 参照 |
| 　sOrderOrderNumber | 注文番号 | CLMKabuNewOrder.sOrderNumber 参照 |
| 　sOrderIssueCode | 銘柄コード | CLMKabuNewOrder.sIssueCode 参照 |
| 　sOrderSizyouC | 市場 | CLMKabuNewOrder.SizyouC 参照 |
| 　sOrderZyoutoekiKazeiC | 譲渡益課税区分 | CLMKabuNewOrder.sZyoutoekiKazeiC 参照 |
| 　sGenkinSinyouKubun | 現金信用区分 | CLMKabuNewOrder.sGenkinShinyouKubun 参照 |
| 　sOrderBensaiKubun | 弁済区分 | 00：なし<br>26：制度信用6ヶ月<br>29：制度信用無期限<br>36：一般信用6ヶ月<br>39：一般信用無期限<br> |
| 　sOrderBaibaiKubun | 売買区分 | CLMKabuNewOrder.sBaibaiKubun 参照 |
| 　sOrderOrderSuryou | 注文株数 | 0～9999999999999 |
| 　sOrderCurrentSuryou | 有効株数 | Ｎ≦CLMKabuNewOrder.sOrderSuryou |
| 　sOrderOrderPrice | 注文単価 | 0.0000～999999999.9999 |
| 　sOrderCondition | 執行条件 | CLMKabuNewOrder.sCondition 参照 |
| 　sOrderOrderPriceKubun | 注文値段区分 | " "：未使用<br>1：成行<br>2：指値<br>3：親注文より高い<br>4：親注文より低い<br> |
| 　sOrderGyakusasiOrderType | 逆指値注文種別 | CLMKabuNewOrder.sGyakusasiOrderType 参照 |
| 　sOrderGyakusasiZyouken | 逆指値条件 | 0.0000～999999999.9999 |
| 　sOrderGyakusasiKubun | 逆指値値段区分 | " "：未使用<br>0：成行<br>1：指値<br> |
| 　sOrderGyakusasiPrice | 逆指値値段 | 0.0000～999999999.9999 |
| 　sOrderTriggerType | トリガータイプ | 0：未トリガー（初期値）<br>トリガー発火後は以下に遷移。<br>1：自動<br>2：手動発注<br>3：手動失効<br> |
| 　sOrderTatebiType | 建日種類 | 信用返済時に指定する返済建玉順序種類指定<br>" "：指定なし<br>1：個別指定<br>2：建日順<br>3：単価益順<br>4：単価損順<br> |
| 　sOrderZougen | リバース増減値 | 未使用 |
| 　sOrderYakuzyouSuryo | 成立株数 | 0～9999999999999 |
| 　sOrderYakuzyouPrice | 成立単価 | 0.0000～999999999.9999 |
| 　sOrderUtidekiKbn | 内出来区分 | " "：約定分割以外<br>2：約定分割<br> |
| 　sOrderSikkouDay | 執行日 | YYYYMMDD |
| 　sOrderStatusCode | 状態コード | \[通常注文\]の状態<br>0：受付未済<br>1：未約定<br>2：受付エラー<br>3：訂正中<br>4：訂正完了<br>5：訂正失敗<br>6：取消中<br>7：取消完了<br>8：取消失敗<br>9：一部約定<br>10：全部約定<br>11：一部失効<br>12：全部失効<br>13：発注待ち<br>14：無効<br>15：切替注文<br>16：切替完了<br>17：切替注文失敗<br>19：繰越失効<br>20：一部障害処理<br>21：障害処理<br>\[逆指値注文\]、\[通常+逆指値注文\]の状態<br>15：逆指注文(切替中)<br>16：逆指注文(未約定)<br>17：逆指注文(失敗)<br>50：発注中<br> |
| 　sOrderStatus | 状態名称 | 状態コードの名称 |
| 　sOrderYakuzyouStatus | 約定ステータス | 0：未約定<br>1：一部約定<br>2：全部約定<br>3：約定中<br> |
| 　sOrderOrderDateTime | 注文日付 | YYYYMMDDHHMMSS<br>00000000000000<br> |
| 　sOrderOrderExpireDay | 有効期限 | YYYYMMDD<br>00000000<br> |
| 　sOrderKurikosiOrderFlg | 繰越注文フラグ | 0：当日注文<br>1：繰越注文<br>2：無効<br> |
| 　sOrderCorrectCancelKahiFlg | 訂正取消可否フラグ | 0：可(取消、訂正)<br>1：否<br>2：一部可(取消のみ)<br> |
| 　sGaisanDaikin | 概算代金 | \-999999999999999～9999999999999999 |

  
  

## 注文約定一覧（詳細）

### 要求

```
{
 "sCLMID":"CLMOrderListDetail",
 "sOrderNumber":"18000002",
 "sEigyouDay":"20231018"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMOrderListDetail |
| sOrderNumber | 注文番号 | CLMKabuNewOrder.sOrderNumber 参照 |
| sEigyouDay | 営業日 | CLMKabuNewOrder.sEigyouDay 参照 |

【注意】  
　要求項目は全て必須指定です。  

  

  
  

### 応答

```
{
 "sCLMID":"CLMOrderListDetail",
 "sResultCode":"0",
 "sResultText":"",
 "sWarningCode":"0",
 "sWarningText":"",
 "sOrderNumber":"18000004",
 "sEigyouDay":"20231018",
 "sIssueCode":"8411",
 "sOrderSizyouC":"00",
 "sOrderBaibaiKubun":"1",
 "sGenkinSinyouKubun":"4",
 "sOrderBensaiKubun":"26",
 "sOrderCondition":"0",
 "sOrderOrderPriceKubun":"1",
 "sOrderOrderPrice":"0.0000",
 "sOrderOrderSuryou":"100",
 "sOrderCurrentSuryou":"0",
 "sOrderStatusCode":"10",
 "sOrderStatus":"全部約定",
 "sOrderOrderDateTime":"20231018104821",
 "sOrderOrderExpireDay":"00000000",
 "sChannel":"1",
 "sGenbutuZyoutoekiKazeiC":"1",
 "sSinyouZyoutoekiKazeiC":"1",
 "sGyakusasiOrderType":"0",
 "sGyakusasiZyouken":"0.0000",
 "sGyakusasiKubun":" ",
 "sGyakusasiPrice":"0.0000",
 "sTriggerType":"0",
 "sTriggerTime":"00000000000000",
 "sUkewatasiDay":"20231020",
 "sYakuzyouPrice":"2300.0000",
 "sYakuzyouSuryou":"100",
 "sBaiBaiDaikin":"230000",
 "sUtidekiKubun":" ",
 "sGaisanDaikin":"-11",
 "sBaiBaiTesuryo":"0",
 "sShouhizei":"0",
 "sTatebiType":"1",
 "sSizyouErrorCode":"",
 "sZougen":"",
 "sOrderAcceptTime":"20231018104942",
 "sOrderExpireDayLimit":"20231031",
 "aYakuzyouSikkouList":
 [
  {
   "sYakuzyouWarningCode":"0",
   "sYakuzyouWarningText":"",
   "sYakuzyouSuryou":"100",
   "sYakuzyouPrice":"2300.0000",
   "sYakuzyouDate":"20231018104942"
  }
 ],
 "aKessaiOrderTategyokuList":
 [
  {
   "sKessaiWarningCode":"0",
   "sKessaiWarningText":"",
   "sKessaiTatebiZyuni":"1",
   "sKessaiTategyokuDay":"20231018",
   "sKessaiTategyokuPrice":"2300.0000",
   "sKessaiOrderSuryo":"100",
   "sKessaiYakuzyouSuryo":"100",
   "sKessaiYakuzyouPrice":"2300.0000",
   "sKessaiTateTesuryou":"0",
   "sKessaiZyunHibu":"11",
   "sKessaiGyakuhibu":"0",
   "sKessaiKakikaeryou":"0",
   "sKessaiKanrihi":"0",
   "sKessaiKasikaburyou":"0",
   "sKessaiSonota":"0",
   "sKessaiSoneki":"-11"
  }
 ]
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMOrderListDetail |
| sResultCode | 結果コード | CLMKabuNewOrder.sResultCode 参照 |
| sResultText | 結果テキスト | CLMKabuNewOrder.sResultText 参照 |
| sWarningCode | 警告コード | CLMKabuNewOrder.sWarningCode 参照 |
| sWarningTexts | 警告テキスト | CLMKabuNewOrder.sWarningTexts 参照 |
| sOrderNumber | 注文番号 | CLMKabuNewOrder.sOrderNumber 参照 |
| sEigyouDay | 営業日 | CLMKabuNewOrder.sEigyouDay 参照 |
| sIssueCode | 銘柄コード | CLMKabuNewOrder.sIssueCode 参照 |
| sOrderSizyouC | 市場 | CLMKabuNewOrder.sSizyouC 参照 |
| sOrderBaibaiKubun | 売買区分 | CLMKabuNewOrder.sBaibaiKubun 参照 |
| sGenkinSinyouKubun | 現金信用区分 | CLMKabuNewOrder.sGenkinShinyouKubun 参照 |
| sOrderBensaiKubun | 弁済区分 | CLMOrderList.sOrderBensaiKubun 参照 |
| sOrderCondition | 執行条件 | CLMKabuNewOrder.sCondition 参照 |
| sOrderOrderPriceKubun | 注文値段区分 | CLMOrderList.sOrderOrderPriceKubun 参照 |
| sOrderOrderPrice | 注文単価 | CLMOrderList.sOrderOrderPrice 参照 |
| sOrderOrderSuryou | 注文株数 | CLMOrderList.sOrderOrderSuryou 参照 |
| sOrderCurrentSuryou | 有効株数 | CLMOrderList.sOrderCurrentSuryou 参照 |
| sOrderStatusCode | 状態コード | CLMOrderList.sOrderStatusCode 参照 |
| sOrderStatus | 状態名称 | CLMOrderList.sOrderStatus 参照 |
| sOrderOrderDateTime | 注文日付 | CLMOrderList.sOrderOrderDateTime 参照 |
| sOrderOrderExpireDay | 有効期限 | CLMOrderList.sOrderOrderExpireDay 参照 |
| sChannel | チャネル | 1：標準Ｗｅｂ（PC）<br>2：コールセンター（CC2）<br>3：コールセンター（CC3）<br>4：コールセンター（CC4）<br>5：モバイル（MBL）<br>6：リッチ（RCA）<br>7：スマホ・タブレット（SMT）<br>8：iPadアプリ（IPA）<br>B：BRiSK NEXT（BRiSK）<br>E：リッチ（RCH）<br>F：ｅ支店・ＡＰＩ（API）<br> |
| sGenbutuZyoutoekiKazeiC | 現物口座区分 | CLMOrderList.sOrderZyoutoekiKazeiC 参照 |
| sSinyouZyoutoekiKazeiC | 建玉口座区分 | 1：特定<br>3：一般<br> |
| sGyakusasiOrderType | 逆指値注文種別 | 0：通常<br>1：逆指値<br>2：通常＋逆指値<br> |
| sGyakusasiZyouken | 逆指値条件 | 0.0000～999999999.9999 |
| sGyakusasiKubun | 逆指値値段区分 | CLMOrderList.sOrderGyakusasiKubun 参照 |
| sGyakusasiPrice | 逆指値値段 | 0.0000～999999999.9999 |
| sTriggerType | トリガータイプ | CLMOrderList.sOrderTriggerType 参照 |
| sTriggerTime | トリガー日時 | YYYYMMDDHHMMSS<br>00000000000000<br> |
| sUkewatasiDay | 受渡日 | YYYYMMDD<br>00000000<br> |
| sYakuzyouPrice | 約定単価 | 0.0000～999999999.9999 |
| sYakuzyouSuryou | 約定株数 | 0～9999999999999 |
| sBaiBaiDaikin | 売買代金 | 0～9999999999999999 |
| sUtidekiKubun | 内出来区分 | CLMOrderList.sOrderUtidekiKbn 参照 |
| sGaisanDaikin | 概算代金 | 0～9999999999999999 |
| sBaiBaiTesuryo | 手数料 | 0～9999999999999999 |
| sShouhizei | 消費税 | 0～9999999999999999 |
| sTatebiType | 建日種類 | CLMOrderList.sOrderTatebiType 参照 |
| sSizyouErrorCode | 取引所エラー等理由コード | ""：正常<br>上記以外は[マスタ情報ダウンロード](#CLMEventDownload)<br>取引所エラー等理由コード（CLMOrderErrReason）参照<br> |
| sZougen | リバース増減値 | 未使用 |
| sOrderAcceptTime | 取引所受付／エラー時刻 | YYYYMMDDHHMMSS<br>00000000000000<br>※「通常＋逆指値」の場合は、最初の通常注文の市場注文受付時刻をセット<br> |
| sOrderExpireDayLimit | 注文失効日付 | YYYYMMDD |
| aYakuzyouSikkouList | 約定失効リスト | 以下項目を配列で応答、情報が無い場合は"" |
| 　sYakuzyouWarningCode | 警告コード | CLMKabuNewOrder.sWarningCode 参照 |
| 　sYakuzyouWarningText | 警告テキスト | CLMKabuNewOrder.sWarningTexts 参照 |
| 　sYakuzyouSuryou | 約定数量 | 0～9999999999999 |
| 　sYakuzyouPrice | 約定価格 | 0.0000～999999999.9999 |
| 　sYakuzyouDate | 約定日時 | YYYYMMDDHHMMSS<br>00000000000000<br> |
| aKessaiOrderTategyokuList | 決済注文建株指定リスト | 以下項目を配列で応答、情報が無い場合は"" |
| 　sKessaiWarningCode | 警告コード | CLMKabuNewOrder.sWarningCode 参照 |
| 　sKessaiWarningText | 警告テキスト | CLMKabuNewOrder.sWarningTexts 参照 |
| 　sKessaiTatebiZyuni | 順位 | 0～999999999 |
| 　sKessaiTategyokuDay | 建日 | YYYYMMDD<br>00000000<br> |
| 　sKessaiTategyokuPrice | 建単価 | 0.0000～999999999.9999 |
| 　sKessaiOrderSuryo | 返済注文株数 | 0～9999999999999 |
| 　sKessaiYakuzyouSuryo | 約定株数 | 0～9999999999999 |
| 　sKessaiYakuzyouPrice | 約定単価 | 0.0000～999999999.9999 |
| 　sKessaiTateTesuryou | 建手数料 | 0～9999999999999999 |
| 　sKessaiZyunHibu | 順日歩 | 0～9999999999999999 |
| 　sKessaiGyakuhibu | 逆日歩 | 0～9999999999999999 |
| 　sKessaiKakikaeryou | 書換料 | 0～9999999999999999 |
| 　sKessaiKanrihi | 管理費 | 0～9999999999999999 |
| 　sKessaiKasikaburyou | 貸株料 | 0～9999999999999999 |
| 　sKessaiSonota | その他 | 0～9999999999999999 |
| 　sKessaiSoneki | 決済損益/受渡代金 | \-999999999999999～9999999999999999 |

  
  

## 可能額サマリー

### 要求

```
{
 "sCLMID":"CLMZanKaiSummary"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMZanKaiSummary |

  
  

### 応答

```
{
 "sCLMID":"CLMZanKaiSummary",
 "sResultCode":"0",
 "sResultText":"",
 "sWarningCode":"0",
 "sWarningText":"",
 "sUpdateDate":"202310200849",
 "sOisyouHasseiFlg":"0",
 "sOhzsKeisanDay":"",
 "sOhzsGenkinHosyoukin":"",
 "sOhzsDaiyouHyoukagaku":"",
 "sOhzsSasiireHosyoukin":"",
 "sOhzsHyoukaSoneki":"",
 "sOhzsSyokeihi":"",
 "sOhzsMiukeKessaiSon":"",
 "sOhzsMiukeKessaiEki":"",
 "sOhzsUkeireHosyoukin":"",
 "sOhzsTatekabuDaikin":"",
 "sOhzsItakuHosyoukinRitu":"",
 "sTatekaekinHasseiFlg":"0",
 "sThzNyukinKigenDay":"",
 "sThzSeisangaku":"",
 "sThzHibakariKousokukin":"",
 "sThzHurikaegaku":"",
 "sThzHituyouNyukingaku":"",
 "sThzKakuteiFlg":"",
 "sGenbutuKabuKaituke":"1144578",
 "sSinyouSinkidate":"26291254",
 "sSinyouGenbiki ":"1144578",
 "sHosyouKinritu":"12427.44",
 "sNseityouTousiKanougaku":"",
 "sTousinKaituke":"1144578",
 "sRuitouKaituke":"0",
 "sIPOKounyu":"1144578",
 "sSyukkin":"1144578",
 "sFusokugaku":"0",
 "sLargeKaidateYoryoku":"0",
 "sMiniKaidateYoryoku ":"0",
 "sLargeUridateYoryoku":"0",
 "sMiniUridateYoryoku":"0",
 "sOpKaidateYoryokyu":"0",
 "sSyoukokinFusokugaku":"0",
 "sGenbutuBaibaiDaikin":"0",
 "sGenbutuOrderCount":"0",
 "sGenbutuYakuzyouCount":"0",
 "sSinyouBaibaiDaikin":"0",
 "sSinyouOrderCount":"0",
 "sSinyouYakuzyouCount":"0",
 "sSakiBaibaiDaikin":"0",
 "sSakiOrderCount":"0",
 "sSakiYakuzyouCount":"0",
 "sOpBaibaiDaikin":"0",
 "sOpOrderCount":"0",
 "sOpYakuzyouCount":"0",
 "aHikazeiKouzaList":
 [
  {
   "sHikazeiTekiyouYear":"2023",
   "sSeityouTousiKanougaku":"300000"
  }
 ],
 "aOisyouHasseiZyoukyouList":"",
 "aHosyoukinSeikyuZyoukyouList":""
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMZanKaiSummary |
| sResultCode | 結果コード | CLMKabuNewOrder.sResultCode 参照 |
| sResultText | 結果テキスト | CLMKabuNewOrder.sResultText 参照 |
| sWarningCode | 警告コード | CLMKabuNewOrder.sWarningCode 参照 |
| sWarningTexts | 警告テキスト | CLMKabuNewOrder.sWarningTexts 参照 |
| sIssueCode | 銘柄コード | 要求設定値 |
| sUpdateDate | 更新日時 | YYYYMMDDHHMM |
| sOisyouHasseiFlg | 追証発生フラグ | 1:追証　発生（追証発生状況詳細．ＯＸＯＸを設定）<br>0:追証未発生（追証発生状況詳細．ＯＸＯＸ未設定）<br> |
| sOhzsKeisanDay | 追証発生状況詳細.計算日 | YYYYMMDD |
| sOhzsGenkinHosyoukin | 追証発生状況詳細.現金保証金 | 0～9999999999999999 |
| sOhzsDaiyouHyoukagaku | 追証発生状況詳細.代用証券評価額 | 0～9999999999999999 |
| sOhzsSasiireHosyoukin | 追証発生状況詳細.差入保証金 | 0～9999999999999999 |
| sOhzsHyoukaSoneki | 追証発生状況詳細.評価損益 | 0～9999999999999999 |
| sOhzsSyokeihi | 追証発生状況詳細.諸経費 | 0～9999999999999999 |
| sOhzsMiukeKessaiSon | 追証発生状況詳細.未受渡決済損 | 0～9999999999999999 |
| sOhzsMiukeKessaiEki | 追証発生状況詳細.未受渡決済益 | 0～9999999999999999 |
| sOhzsUkeireHosyoukin | 追証発生状況詳細.受入保証金 | 0～9999999999999999 |
| sOhzsTatekabuDaikin | 追証発生状況詳細.建株代金 | 0～9999999999999999 |
| sOhzsItakuHosyoukinRitu | 追証発生状況詳細.委託保証金率(%) | 0～9999999999999 |
| sTatekaekinHasseiFlg | 立替金発生フラグ | 1:立替金　発生（立替金発生状況．ＯＸＯＸを設定）<br>0:立替金未発生（立替金発生状況．ＯＸＯＸ未設定）<br> |
| sThzNyukinKigenDay | 立替金発生状況.入金期限 | YYYYMMDD |
| sThzSeisangaku | 立替金発生状況.精算額 | 0～9999999999999999 |
| sThzHibakariKousokukin | 立替金発生状況.日計り拘束金 | 0～9999999999999999 |
| sThzHurikaegaku | 立替金発生状況.振替額 | 0～9999999999999999 |
| sThzHituyouNyukingaku | 立替金発生状況.必要入金額 | 0～9999999999999999 |
| sThzKakuteiFlg | 立替金発生状況.確定フラグ | 1:入金請求管理.計算日＜営業日<br>0:上記外<br> |
| sGenbutuKabuKaituke | 株式現物買付可能額 | 0～9999999999999999 |
| sSinyouSinkidate | 信用新規建可能額 | 0～9999999999999999 |
| sSinyouGenbiki | 信用現引可能額 | 0～9999999999999999 |
| sHosyouKinritu | 委託保証金率(%) | 0～9999999999.99 |
| sNseityouTousiKanougaku | NISA成長投資可能額 | 0～9999999999999999 |
| sTousinKaituke | 投信買付可能額 | 0～9999999999999999 |
| sRuitouKaituke | MMF・中国F買付 | 0～9999999999999999 |
| sIPOKounyu | IPO購入可能額 | 0～9999999999999999 |
| sSyukkin | 出金可能額 | 0～9999999999999999 |
| sFusokugaku | 不足額(入金請求額） | 0～9999999999999999 |
| sLargeKaidateYoryoku | 先物買建 | 0～9999999999999 |
| sMiniKaidateYoryoku | OPプット売建(ミニ) | 0～9999999999999 |
| sLargeUridateYoryoku | 先物売建 | 0～9999999999999 |
| sMiniUridateYoryoku | OPコール売建(ミニ) | 0～9999999999999 |
| sOpKaidateYoryokyu | オプション新規買建 | 0～9999999999999999 |
| sSyoukokinFusokugaku | 証拠金不足額（本日請求額） | 0～9999999999999999 |
| sGenbutuBaibaiDaikin | 現物売買代金 | 0～9999999999999999 |
| sGenbutuOrderCount | 現物注文件数 | 0～9999999999999 |
| sGenbutuYakuzyouCount | 現物約定件数 | 0～9999999999999 |
| sSinyouBaibaiDaikin | 信用売買代金 | 0～9999999999999999 |
| sSinyouOrderCount | 信用注文件数 | 0～9999999999999 |
| sSinyouYakuzyouCount | 信用約定件数 | 0～9999999999999 |
| sSakiBaibaiDaikin | 先物売買代金 | 0～9999999999999999 |
| sSakiOrderCount | 先物注文件数 | 0～9999999999999 |
| sSakiYakuzyouCount | 先物約定件数 | 0～9999999999999 |
| sOpBaibaiDaikin | オプション売買代金 | 0～9999999999999999 |
| sOpOrderCount | オプション注文件数 | 0～9999999999999 |
| sOpYakuzyouCount | オプション約定件数 | 0～9999999999999 |
| aHikazeiKouzaList | 非課税口座リスト | 以下レコードを配列で設定 |
| 　sHikazeiTekiyouYear | 適用年（対象年） | YYYY、非課税適用年度（今年か翌年） |
| 　sSeityouTousiKanougaku | 成長投資可能額 | 0～999999999999999 |
| aOisyouHasseiZyoukyouList | 追証発生状況リスト | 以下項目を配列で応答、情報が無い場合は"" |
| 　sOhzHasseiDay | 発生日 | YYYYMMDD |
| 　sOhzHosyoukinRitu | 保証金率(%) | 0～9999999999999999 |
| 　sOhzNyukinKigenDay | 入金期限 | YYYYMMDDHHMM |
| 　sOhzOisyouKingaku | 追証金額 | 0～9999999999999999 |
| 　sOhzKakuteiFlg | 確定フラグ | 1:入金請求管理.計算日＜営業日<br>0:上記外<br> |
| 　sOhzHosyoukinZougen | 保証金増減 | 0～9999999999999999 |
| 　sOhzNyukin | 入金 | 0～9999999999999999 |
| 　sOhzTategyokuKessai | 建玉決済 | 0～9999999999999999 |
| 　sOhzKessaisonNyukin | 決済損入金 | 0～9999999999999999 |
| 　sOhzMikaisyouKingaku | 未解消金額 | 0～9999999999999999 |
| 　sOhzMikaisyouKingakuFlg | 未解消金額フラグ | 未使用 |
| aHosyoukinSeikyuZyoukyouList | 保証金請求発生状況リスト | 以下項目を配列で応答、情報が無い場合は"" |
| 　sHshzNyukinKigenDay | 入金期限 | 0<br>YYYYMMDDHHMM<br> |
| 　sHshzHosyoukinHasseiDay | 保証金発生日 | 0<br>YYYYMMDDHHMM<br> |
| 　sHshzHosyoukin | 保証金 | 0～9999999999999999 |
| 　sHshzGenkinHosyoukinHasseiDay | 現金保証金発生日 | 0<br>YYYYMMDDHHMM<br> |
| 　sHshzGenkinHosyoukin | 現金保証金 | 0～9999999999999999 |

  
  

## 可能額推移

### 要求

```
{
 "sCLMID":"CLMZanKaiKanougakuSuii"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMZanKaiKanougakuSuii |

  
  

### 応答

```
{
 "sCLMID":"CLMZanKaiKanougakuSuii",
 "sResultCode":"0",
 "sResultText":"",
 "sWarningCode":"0",
 "sWarningText":"",
 "sUpdateDate":"202310201242",
 "sNearaiKubun":"0",
 "aKanougakuSuiiList":
 [
  {
   "sHituke":"20231020",
   "sAzukariKin":"1144578",
   "sHattyuZyutoukin":"0",
   "sHibakariKousokukin":"0",
   "sSonotaKousokukin":"0",
   "sGenkinHosyoukin":"1144578",
   "sDaiyouHyoukagaku":"202310200849",
   "sSasiireHosyoukin":"8707818",
   "sSinyouTateHyoukaSon":"8580",
   "sSinyouTateHyoukaEki":"0",
   "sSinyouTadeSyoukeihi":"24",
   "sMiukewatasiKessaiSon":"0",
   "sMiukewatasiKessaiEki":"0",
   "sUkeireHosyoukin":"8699214",
   "sMikessaiTateDaikin":"70000",
   "sGenbikiWatasiTateDaikin":"0",
   "sHituyouHosyoukin":"23100",
   "sHituyouGenkinHosyoukin":"0",
   "sHosyoukinYoryoku":"8676114",
   "sGenkinHosyoukinYoryoku":"1144578",
   "sItakuHosyoukinRitu":"12427.44",
   "sHosyoukinHikidasiKousokukin":"308604",
   "sHosyoukinHikidasiYoryoku":"8399214",
   "sOisyouHituyouHosyoukin":"308604",
   "sOisyouYoryoku":"8399214",
   "sFusokugaku":"0",
   "sGenbutuKaitukeKanougaku":"1144578",
   "sSinyouSinkidateKanougaku":"26291254",
   "sGenbikiKanougaku":"1144578",
   "sTousinKaitukeKanougaku":"1144578",
   "sSyukkinKanougaku":"1144578"
  }
 ]
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMZanKaiKanougakuSuii |
| sResultCode | 結果コード | CLMKabuNewOrder.sResultCode 参照 |
| sResultText | 結果テキスト | CLMKabuNewOrder.sResultText 参照 |
| sWarningCode | 警告コード | CLMKabuNewOrder.sWarningCode 参照 |
| sWarningTexts | 警告テキスト | CLMKabuNewOrder.sWarningTexts 参照 |
| sIssueCode | 銘柄コード | 要求設定値 |
| sUpdateDate | 更新日時 | YYYYMMDDHHMM |
| sNearaiKubun | 値洗い区分 | 0:値洗い停止<br>1:値洗い中<br>2:値洗い終了<br> |
| aKanougakuSuiiList | 可能額推移リスト | 以下項目を配列で応答、情報が無い場合は""<br>\[0\]:当日営業日<br>\[1\]:２営業日<br>\[2\]:３営業日<br>\[3\]:４営業日<br>\[4\]:５営業日<br>\[5\]:６営業日<br> |
| 　sHituke | 日付 | YYYYMMDD |
| 　sAzukariKin | 預り金 | 0～9999999999999999 |
| 　sHattyuZyutoukin | 発注済み注文充当金 | 0～9999999999999999 |
| 　sHibakariKousokukin | 日計り拘束金 | 0～9999999999999999 |
| 　sSonotaKousokukin | その他拘束金 | 0～9999999999999999 |
| 　sGenkinHosyoukin | 現金保証金 | \-999999999999999～9999999999999999 |
| 　sDaiyouHyoukagaku | 代用証券評価額 | 0～9999999999999999 |
| 　sSasiireHosyoukin | 差入保証金 | 0～9999999999999999 |
| 　sSinyouTateHyoukaSon | 信用建株 評価損 | 0～9999999999999999 |
| 　sSinyouTateHyoukaEki | 信用建株 評価益 | 0～9999999999999999 |
| 　sSinyouTadeSyoukeihi | 信用建株 諸経費 | 0～9999999999999999 |
| 　sMiukewatasiKessaiSon | 信用建株 未受渡決済損 | 0～9999999999999999 |
| 　sMiukewatasiKessaiEki | 信用建株 未受渡決済益 | 0～9999999999999999 |
| 　sUkeireHosyoukin | 受入保証金 | \-999999999999999～9999999999999999 |
| 　sMikessaiTateDaikin | 未決済建株代金 | 0～9999999999999999 |
| 　sGenbikiWatasiTateDaikin | 現引/現渡建株代金 | 0～9999999999999999 |
| 　sHituyouHosyoukin | 必要保証金 | 0～9999999999999999 |
| 　sHituyouGenkinHosyoukin | 必要現金保証金 | 0～9999999999999999 |
| 　sHosyoukinYoryoku | 保証金余力 | 0～9999999999999999 |
| 　sGenkinHosyoukinYoryoku | 現金保証金余力 | 0～9999999999999999 |
| 　sItakuHosyoukinRitu | 委託保証金率(%) | \-999999999.99～9999999999.99 |
| 　sHosyoukinHikidasiKousokukin | 保証金引出拘束金 | 0～9999999999999999 |
| 　sHosyoukinHikidasiYoryoku | 保証金引出余力 | 0～9999999999999999 |
| 　sOisyouHituyouHosyoukin | 追証必要保証金 | 0～9999999999999999 |
| 　sOisyouYoryoku | 追証余力 | 0～9999999999999999 |
| 　sFusokugaku | 追証/立替金/保証金不足額 | 0～9999999999999999 |
| 　sGenbutuKaitukeKanougaku | 現物株式買付可能額 | \-999999999999999～9999999999999999 |
| 　sSinyouSinkidateKanougaku | 信用新規建可能額 | \-999999999999999～9999999999999999 |
| 　sGenbikiKanougaku | 信用現引可能額 | \-999999999999999～9999999999999999 |
| 　sTousinKaitukeKanougaku | 投信買付可能額、 | \-999999999999999～9999999999999999 |
| 　sSyukkinKanougaku | 出金可能額 | \-999999999999999～9999999999999999 |

  
  

## 現物株式買付可能額詳細

### 要求

```
{
 "sCLMID":"CLMZanKaiGenbutuKaitukeSyousai",
 "sHitukeIndex":"3"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMZanKaiGenbutuKaitukeSyousai |
| sHitukeIndex | 日付インデックス | 3:第4営業日<br>4:第5営業日<br>5:第6営業日<br> |

  
  

### 応答

```
{
 "sCLMID":"CLMZanKaiGenbutuKaitukeSyousai",
 "sResultCode":"0",
 "sResultText":"",
 "sWarningCode":"0",
 "sWarningText":"",
 "sHitukeIndex":"3",
 "sHituke":"20231030",
 "sGenkinHosyoukin":"1383069",
 "sHosyoukinGenbutuKaitukeKanouga":"1383069",
 "sGenbutuKaitukeKanougaku":"1383069",
 "sAzukariKin":"1383069",
 "sHattyuZyutoukin":"0",
 "sHibakariKousokukin":"0",
 "sSonotaKousokukin":"0",
 "sHituyouGenkinHosyoukin":"0",
 "sDaiyouHyoukagaku":"7257880",
 "sTatekabuHyoukaSoneki":"-8940",
 "sTatekabuSyoukeihi":"232",
 "sMiukewatasiKessaiSon":"0",
 "sMiukewatasiKessaiEki":"0",
 "sUkeireHosyoukin":"8631777",
 "sHituyouHosyoukin":"244658",
 "sHosyoukinYoryoku":"8387119"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMZanKaiGenbutuKaitukeSyousai |
| sResultCode | 結果コード | CLMKabuNewOrder.sResultCode 参照 |
| sResultText | 結果テキスト | CLMKabuNewOrder.sResultText 参照 |
| sWarningCode | 警告コード | CLMKabuNewOrder.sWarningCode 参照 |
| sWarningTexts | 警告テキスト | CLMKabuNewOrder.sWarningTexts 参照 |
| sHitukeIndex | 日付インデックス | 要求設定値 |
| sHituke | 指定日（日付） | YYYYMMDD |
| sGenkinHosyoukin | 現金保証金 | \-999999999999999～9999999999999999 |
| sHosyoukinGenbutuKaitukeKanouga | 保証金からの現物株式買付可能額 | 0～9999999999999999 |
| sGenbutuKaitukeKanougaku | 現物株式買付可能額 | \-999999999999999～9999999999999999 |
| sAzukariKin | 預り金 | 0～9999999999999999 |
| sHattyuZyutoukin | 発注済み注文充当金 | 0～9999999999999999 |
| sHibakariKousokukin | 日計り拘束金 | 0～9999999999999999 |
| sSonotaKousokukin | その他拘束金 | 0～9999999999999999 |
| sHituyouGenkinHosyoukin | 必要現金保証金 | 0～9999999999999999 |
| sDaiyouHyoukagaku | 代用証券評価額 | 0～9999999999999999 |
| sTatekabuHyoukaSoneki | 建株評価損益 | \-999999999999999～9999999999999999 |
| sTatekabuSyoukeihi | 建株諸経費 | 0～9999999999999999 |
| sMiukewatasiKessaiSon | 未受渡建株決済損 | 0～9999999999999999 |
| sMiukewatasiKessaiEki | 未受渡建株決済益 | 0～9999999999999999 |
| sUkeireHosyoukin | 受入保証金 | \-999999999999999～9999999999999999 |
| sHituyouHosyoukin | 必要保証金 | \-999999999999999～9999999999999999 |
| sHosyoukinYoryoku | 保証金余力 | \-999999999999999～9999999999999999 |

  
  

## 信用新規建て可能額詳細

### 要求

```
{
 "sCLMID":"CLMZanKaiSinyouSinkidateSyousai",
 "sHitukeIndex":"3"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMZanKaiSinyouSinkidateSyousai |
| sHitukeIndex | 日付インデックス | 0:第1営業日<br>1:第2営業日<br>2:第3営業日<br>3:第4営業日<br>4:第5営業日<br>5:第6営業日<br> |

  
  

### 応答

```
{
 "sCLMID":"CLMZanKaiSinyouSinkidateSyousai",
 "sResultCode":"0",
 "sResultText":"",
 "sWarningCode":"0",
 "sWarningText":"",
 "sHitukeIndex":"3",
 "sHituke":"20231030",
 "sUkeireHosyoukin":"8631777",
 "sHituyouHosyoukin":"244658",
 "sHosyoukinYoryoku":"8387119",
 "sHosyoukinTyousyuRitu":"33",
 "sSinyouSinkidateKanougaku":"25415512",
 "sAzukariKin":"1383069",
 "sHattyuZyutoukin":"0",
 "sSonotaKousokukin":"0",
 "sGenkinHosyoukin":"1383069",
 "sDaiyouHyoukagaku":"7257880",
 "sHattyuDaiyouHyoukagaku":"0",
 "sSasiireHosyoukin":"8640949",
 "sSinkiTesuryou":"0",
 "sHibuGyakuhibuKousokuki":"232",
 "sHibuGyakuhibuSyueki":"0",
 "sSonotaTateSyokeihi":"0",
 "sSinyouTadeSyoukeihi":"232",
 "sSinyouTateHyoukaSon":"8940",
 "sSinyouTateHyoukaEki":"0",
 "sTatekabuHyoukaSoneki":"-8940",
 "sMiukewatasiKessaiSon":"0",
 "sMiukewatasiKessaiEki":"0",
 "sSaiteiHituyouHosyoukin":"300000",
 "sHosyoukin":"244658",
 "sHattyuHosyoukin":"0",
 "sGenbikiWatasiHosyoukin":"0",
 "sMikessaiGenkinHosyoukin":"0",
 "sHattyuGenkinHosyoukin":"0",
 "sGenbwGenkinHosyoukin":"0",
 "sHituyouGenkinHosyoukin":"0",
 "sHosyoukinRitu":"33",
 "sHosyoukinIziRitu":"30",
 "sHosyoukinRituIziYoryoku":"8387119",
 "sHosyoukinIzirituIziYoryoku":"8409360",
 "sMikessaiTateDaikin":"741390",
 "sHattyuTateDaikin":"0",
 "sGenbikiWatasiTateDaikin":"0",
 "sItakuHosyoukinRitu":"1164.26",
 "sTouzituKessaiSon":"0",
 "sTouzituKessaiEki":"0",
 "sKessaiTotalToday":"0",
 "sTouzituKessaiZenHyouka":"0",
 "sUkewatasiTategyokuSon":"0",
 "sUkewatasiTategyokuEki":"0",
 "sKessaiTotalSiteibi":"0"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMZanKaiSinyouSinkidateSyousai |
| sResultCode | 結果コード | CLMKabuNewOrder.sResultCode 参照 |
| sResultText | 結果テキスト | CLMKabuNewOrder.sResultText 参照 |
| sWarningCode | 警告コード | CLMKabuNewOrder.sWarningCode 参照 |
| sWarningTexts | 警告テキスト | CLMKabuNewOrder.sWarningTexts 参照 |
| sHitukeIndex | 日付インデックス | 要求設定値 |
| sHituke | 指定日（日付） | YYYYMMDD |
| sUkeireHosyoukin | 受入保証金 | \-999999999999999～9999999999999999 |
| sHituyouHosyoukin | 必要保証金 | \-999999999999999～9999999999999999 |
| sHosyoukinYoryoku | 保証金余力 | \-999999999999999～9999999999999999 |
| sHosyoukinTyousyuRitu | 保証金徴収率(%) | 0～9999999999999 |
| sSinyouSinkidateKanougaku | 信用新規建可能額 | \-999999999999999～9999999999999999 |
| sAzukariKin | 預り金 | 0～9999999999999999 |
| sHattyuZyutoukin | 発注済み注文充当金 | 0～9999999999999999 |
| sSonotaKousokukin | その他拘束金 | 0～9999999999999999 |
| sGenkinHosyoukin | 現金保証金 | \-999999999999999～9999999999999999 |
| sDaiyouHyoukagaku | 代用証券評価額 | 0～9999999999999999 |
| sHattyuDaiyouHyoukagaku | 現物買発注分代用証券評価額 | 0～9999999999999999 |
| sSasiireHosyoukin | 差入保証金 | 0～9999999999999999 |
| sSinkiTesuryou | 新規建手数料 | 0～9999999999999999 |
| sHibuGyakuhibuKousokukin | 日歩・逆日歩・貸株料拘束金 | 0～9999999999999999 |
| sHibuGyakuhibuSyueki | 日歩・逆日歩収益 | 0～9999999999999999 |
| sSonotaTateSyokeihi | その他未収費用 | 0～9999999999999999 |
| sSinyouTadeSyoukeihi | 建株諸経費 | 0～9999999999999999 |
| sSinyouTateHyoukaSon | 建株評価損 | 0～9999999999999999 |
| sSinyouTateHyoukaEki | 建株評価益 | 0～9999999999999999 |
| sTatekabuHyoukaSoneki | 建株評価損益 | \-999999999999999～9999999999999999 |
| sMiukewatasiKessaiSon | 未受渡建株決済損 | 0～9999999999999999 |
| sMiukewatasiKessaiEki | 未受渡建株決済益 | 0～9999999999999999 |
| sSaiteiHituyouHosyoukin | 最低必要保証金 | 0～9999999999999999 |
| sHosyoukin | 建株必要保証金 | 0～9999999999999999 |
| sHattyuHosyoukin | 発注分必要保証金 | 0～9999999999999999 |
| sGenbikiWatasiHosyoukin | 現引/現渡必要保証金 | 0～9999999999999999 |
| sMikessaiGenkinHosyoukin | 建株必要保証金（現金） | 0～9999999999999999 |
| sHattyuGenkinHosyoukin | 発注分必要保証金（現金） | 0～9999999999999999 |
| sGenbwGenkinHosyoukin | 現引/現渡必要保証金（現金） | 0～9999999999999999 |
| sHituyouGenkinHosyoukin | 必要保証金（現金） | \-999999999999999～9999999999999999 |
| sHosyoukinRitu | 保証金率(%) | 0～9999999999999 |
| sHosyoukinIziRitu | 保証金維持率(%) | 0～9999999999999 |
| sHosyoukinRituIziYoryoku | 保証金率・維持余力 | \-999999999999999～9999999999999999 |
| sHosyoukinIzirituIziYoryoku | 保証金維持率・維持余力 | \-999999999999999～9999999999999999 |
| sMikessaiTateDaikin | 建株代金 | 0～9999999999999999 |
| sHattyuTateDaikin | 発注分建株代金 | 0～9999999999999999 |
| sGenbikiWatasiTateDaikin | 現引/現渡建株代金 | 0～9999999999999999 |
| sItakuHosyoukinRitu | 委託保証金率(%) | 0～9999999999.99 |
| sTouzituKessaiSon | 本日決済損 | 0～9999999999999999 |
| sTouzituKessaiEki | 本日決済益 | 0～9999999999999999 |
| sKessaiTotalToday | 本日決済損益合計 | 0～9999999999999999 |
| sTouzituKessaiZenHyouka | 本日決済建株の前日価格評価 | 0～9999999999999999 |
| sUkewatasiTategyokuSon | 指定日決済損 | 0～9999999999999999 |
| sUkewatasiTategyokuEki | 指定日決済益 | 0～9999999999999999 |
| sKessaiTotalSiteibi | 指定日決済損益累計 | 0～9999999999999999 |

  
  

## リアル保証金率

### 要求

```
{
 "sCLMID":"CLMZanRealHosyoukinRitu"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMZanRealHosyoukinRitu |

  
  

### 応答

```
{
 "sCLMID":"CLMZanRealHosyoukinRitu",
 "sResultCode":"0",
 "sResultText":"",
 "sWarningCode":"0",
 "sWarningText":"",
 "sSasiireHosyoukin":"8640949",
 "sHyoukaSonEki":"-9172",
 "sUkeireHosyoukin":"8631777",
 "sTateKabuDaikin":"741390",
 "sItakuHosyoukinRitu":"1164.26",
 "sOisyouHituyouHosyoukin":"309172",
 "sOisyouYoryoku":"8331777",
 "sT0SasiireHosyoukin":"8640949",
 "sT0HyoukaSonEki":"-9172",
 "sT0UkeireHosyoukin":"8631777",
 "sT0TateKabuDaikin":"741390",
 "sT0ItakuHosyoukinRitu":"1164.26",
 "sT0OisyouHituyouHosyoukin":"309172",
 "sT0OisyouYoryoku":"8331777",
 "sT5SasiireHosyoukin":"8640949",
 "sT5HyoukaSonEki":"-9172",
 "sT5UkeireHosyoukin":"8631777",
 "sT5TateKabuDaikin":"741390",
 "sT5ItakuHosyoukinRitu":"1164.26",
 "sT5OisyouHituyouHosyoukin":"309172",
 "sT5OisyouYoryoku":"8331777"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMZanRealHosyoukinRitu |
| sResultCode | 結果コード | CLMKabuNewOrder.sResultCode 参照 |
| sResultText | 結果テキスト | CLMKabuNewOrder.sResultText 参照 |
| sWarningCode | 警告コード | CLMKabuNewOrder.sWarningCode 参照 |
| sWarningTexts | 警告テキスト | CLMKabuNewOrder.sWarningTexts 参照 |
| sSasiireHosyoukin | 差入保証金 | 0～9999999999999999 |
| sHyoukaSonEki | 評価損益 | 0～9999999999999999 |
| sUkeireHosyoukin | 受入保証金 | 0～9999999999999999 |
| sTateKabuDaikin | 建株代金 | \-999999999999999～9999999999999999 |
| sItakuHosyoukinRitu | 委託保証金率(%) | 0～9999999999999 |
| sOisyouHituyouHosyoukin | 追証必要保証金 | 0～9999999999999999 |
| sOisyouYoryoku | 追証余力 | 0～9999999999999999 |
| sT0SasiireHosyoukin | 差入保証金 | 0～9999999999999999 |
| sT0HyoukaSonEki | 評価損益 | 0～9999999999999999 |
| sT0UkeireHosyoukin | 受入保証金 | \-999999999999999～9999999999999999 |
| sT0TateKabuDaikin | 建株代金 | 0～9999999999999999 |
| sT0ItakuHosyoukinRitu | 委託保証金率(%) | 0～9999999999999 |
| sT0OisyouHituyouHosyoukin | 追証必要保証金 | 0～9999999999999999 |
| sT0OisyouYoryoku | 追証余力 | 0～9999999999999999 |
| sT5SasiireHosyoukin | 差入保証金 | 0～9999999999999999 |
| sT5HyoukaSonEki | 評価損益 | 0～9999999999999999 |
| sT5UkeireHosyoukin | 受入保証金 | \-999999999999999～9999999999999999 |
| sT5TateKabuDaikin | 建株代金 | 0～9999999999999999 |
| sT5ItakuHosyoukinRitu | 委託保証金率(%) | 0～9999999999999 |
| sT5OisyouHituyouHosyoukin | 追証必要保証金 | 0～9999999999999999 |
| sT5OisyouYoryoku | 追証余力 | 0～9999999999999999 |