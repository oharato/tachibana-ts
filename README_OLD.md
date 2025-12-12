# Tachibana TS

立花証券e支店のAPIを利用するためのTypeScript/Node.jsプロジェクトです。
株価情報の取得、マニュアルのダウンロード、APIクライアント(SDK)の生成などが含まれます。

## ディレクトリ構造と主要ファイル

`src` ディレクトリ以下のコードの概要一覧です。

### メインスクリプト

- **`src/fetch_3031_info.ts`**
  - **概要**: 銘柄コード `3031` (ラクーンHD) の詳細情報、現在値、過去の株価、ニュースを取得し、`out/` ディレクトリにJSON形式で保存します。
  - **機能**:
    - セッション管理機能 (ログイン状態の保存・復元)
    - 取得データの整形 (数値キーから可読キーへのマッピング)
    - ニュースタイトルのデコード (Base64 + URLエンコード + Shift-JIS対応)

- **`src/download_manuals.ts`**
  - **概要**: `target.html` からPDFマニュアルのURLを抽出し、ダウンロードしてMarkdown形式に変換します。
  - **機能**:
    - HTML解析による動的なPDFリンク抽出
    - PDFのダウンロードとテキスト/画像抽出 (Markdown化)

- **`src/generate_reference_docs.ts`**
  - **概要**: APIリファレンスのHTML (`target.html` 相当) を取得・解析し、Markdownドキュメントを生成するためのツールです。
  - **機能**:
    - HTMLのキャッシュ管理
    - Shift_JISデコード
    - HTML -> Markdown 変換 (`turndown` 使用)

- **`src/example-login.ts`**
  - **概要**: 生成されたSDK (`src/sdk/client.ts`) を使用してログインを行うサンプルスクリプトです。

- **`src/analyze.ts`**
  - **概要**: `target.html` の構造を解析するための簡易スクリプトです (Cheerio使用)。

### 設定・ユーティリティ

- **`src/config.ts`**
  - **概要**: プロジェクト全体の設定定数 (ターゲットURL、出力ディレクトリなど) を定義しています。

- **`src/session_manager.ts`**
  - **概要**: APIセッション情報 (`p_no` や各サーバーURL) を `.cache/session.json` に保存・読み込みするためのヘルパーです。

### SDK (System Development Kit)

- **`src/sdk/`**
  - APIクライアントライブラリ本体です。
  - `client.ts`: 立花証券APIへのリクエストを行う `TachibanaClient` クラス。
  - `types.ts`: APIのリクエスト・レスポンスの型定義。

- **`src/sdk-generator/`**
  - HTMLマニュアルからSDKコードを自動生成するためのツール群です。
  - `parser.ts`: HTMLからAPI定義をパースします。
  - `generator.ts`: パース結果から TypeScript コードを生成します。

- **`src/utils/`**
  - 汎用ユーティリティ。
  - `turndown-service.ts`: HTMLをMarkdownに変換する際の設定。
  - `dom-processor.ts`: DOM操作のヘルパー関数。

## セットアップ

1. 依存関係のインストール:
   ```bash
   npm install
   ```

2. 環境変数の設定:
   `.env` ファイルを作成し、以下の情報を設定してください。
   ```env
   TACHIBANA_USER_ID=your_user_id
   TACHIBANA_PASSWORD=your_password
   TACHIBANA_SECOND_PASSWORD=your_second_password
   ```

## 実行方法

- 3031銘柄情報の取得:
  ```bash
  npx ts-node src/fetch_3031_info.ts
  ```

- マニュアルのダウンロードと変換:
  ```bash
  npx ts-node src/download_manuals.ts
  ```
