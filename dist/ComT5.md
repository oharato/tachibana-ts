時価情報機能（REQUEST I/F）

## 時価情報問合取得

### 要求

```
{
 "sCLMID":"CLMMfdsGetMarketPrice",
 "sTargetIssueCode":"6501,6502,6503",
 "sTargetColumn":"pDPP,tDPP:T,pPRP"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMMfdsGetMarketPrice |
| sTargetIssueCode | 対象銘柄コード | 取得したい銘柄コードをカンマ区切りで羅列<br>【注意１】参照<br> |
| sTargetColumn | 対象情報コード | 取得したい情報コードをカンマ区切りで羅列<br>【注意２】参照<br> |

【注意１】  
　最大１２０銘柄まで指定可能、１２０超過分は無視。  
  
【注意２】  
　情報コードについては  
　[立花証券・ｅ支店・ＡＰＩ（ｖ４ｒ７）、EVENT I/F 利用方法、データ仕様](#CLMMfdsGetMarketPrice)  
　「３．（３）FD」、【情報コード一覧】記載の「型＋情報コード」を指定。  

  

  
  

### 応答

```
{
 "sCLMID":"CLMMfdsGetMarketPrice",
 "aCLMMfdsMarketPrice":
 [
  {
   "sIssueCode":"6501",
   "pDPP":"oxox",
   "pPRP":"oxox",
   "tDPP:T":"oxox"
  },
   .
   .
   .
 ]
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMMfdsGetMarketPrice |
| aCLMMfdsMarketPrice | 取得リスト | 以下項目を配列で応答 |
| 　sIssueCode | 対象銘柄コード | 要求設定値 |
| 　pDPP | 対象情報コード | 値 |
| 　pPRP | 対象情報コード | 値 |
| 　tDPP:T | 対象情報コード | 値 |

  
  

## 蓄積情報問合取得

### 要求

```
{
 "sCLMID":"CLMMfdsGetMarketPriceHistory",
 "sIssueCode":"6501",
 "sSizyouC":"00"
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMMfdsGetMarketPriceHistory |
| sIssueCode | 銘柄コード | １要求１銘柄指定<br>例:6501<br> |
| sSizyouC | 市場 | 00：東証<br>引数省略可能（デフォルト＝東証）<br> |

【注意】  
　保持データ（最大約２０年分）を日付昇順で応答します。  

  

  
  

### 応答

```
{
 "sCLMID":"CLMMfdsGetMarketPriceHistory",
 "sIssueCode":"6501",
 "sSizyouC":"00"
 "aCLMMfdsGetMarketPriceHistory":
 [
  {
   "sDate":"YYYYMMDD",
   "pDOP":"oxox",
   "pDHP":"oxox",
   "pDLP":"oxox",
   "pDPP":"oxox",
   "pDV":"oxox",
   "pDOPxK":"oxox",
   "pDHPxK":"oxox",
   "pDLPxK":"oxox",
   "pDPPxK":"oxox",
   "pDVxK":"oxox",
   "pSPUO":"oxox",
   "pSPUC":"oxox",
   "pSPUK":"oxox"
  },
   .
   .
   .
 ]
}
```

  
  

|  |  |  |
| --- | --- | --- |
| sCLMID | 機能ＩＤ | CLMMfdsGetMarketPriceHistory |
| sIssueCode | 銘柄コード | 要求設定値 |
| sSizyouC | 市場 | 要求設定値 |
| aCLMMfdsGetMarketPriceHistory | 取得リスト | 以下項目を配列で応答 |
| 　sDate | 日付 | YYYYMMDD |
| 　pDOP | 始値 | 該当値 |
| 　pDHP | 高値 | 該当値 |
| 　pDLP | 安値 | 該当値 |
| 　pDPP | 終値 | 該当値 |
| 　pDV | 出来高 | 該当値 |
| 　pDOPxK | 始値ｘ分割係数 | 分割換算係数で計算した該当値 |
| 　pDHPxK | 高値ｘ分割係数 | 分割換算係数で計算した該当値 |
| 　pDLPxK | 安値ｘ分割係数 | 分割換算係数で計算した該当値 |
| 　pDPPxK | 終値ｘ分割係数 | 分割換算係数で計算した該当値 |
| 　pDVxK | 出来高÷分割係数 | 分割換算係数で計算した該当値 |
| 　pSPUO | 分割前単位 | 株式分割日のみ設定 |
| 　pSPUC | 分割後単位 | 株式分割日のみ設定 |
| 　pSPUK | 分割換算係数 | 分割換算係数＝分割前単位÷分割後単位<br>株式分割日のみ設定<br> |

【注意】  
　取得レコードがあったら aCLMMfdsGetMarketPriceHistory に該当情報を設定します。