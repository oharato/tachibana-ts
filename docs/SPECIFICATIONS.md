# 立花証券 SDK 仕様書

## アーキテクチャ

SDKは主に2つのレイヤーで構成されます：
1.  **内部レイヤー (`TachibanaClient`)**: HTTP APIの周辺にある既存の低レベルラッパーです。これはプロトコルの生の「ビジネスロジック」（仮想URL、シーケンス番号、Shift_JIS）を処理します。
2.  **パブリックレイヤー (`Tachibana`)**: 内部クライアントを調整し、セッション状態を管理し、データをクリーンなTypeScriptインターフェースにマッピングする、高レベルでユーザーフレンドリーなクラスです。

## ディレクトリ構造

```
src/
  sdk/
    internal/        # 低レベル実装（現在のsdkルートから移動）
      client.ts      # オリジナルのTachibanaClient
      types.ts       # オリジナルの汎用型定義
      constants.ts   # URL定数、エラーコード
    
    lib/             # パブリックな高レベル実装
      tachibana.ts   # メインエントリークラス
      session.ts     # セッション状態ファイル管理
      models.ts      # クリーンで高レベルなデータモデル
    
    cli/             # CLI実装
      index.ts       # CLIエントリーポイント
      commands/      # コマンド実装
        login.ts
        quote.ts
    
    index.ts         # メインエクスポートファイル
```

## パブリックAPI設計

### `Tachibana` クラス

```typescript
interface TachibanaConfig {
  userId?: string;
  password?: string;
  sessionFilePath?: string; // デフォルト: ~/.tachibana-session.json または ./tachibana-session.json
}

class Tachibana {
  constructor(config?: TachibanaConfig);

  // 認証
  async connect(): Promise<void>; // ログインまたはセッションの自動復元
  async login(userId: string, pass: string, onRetry?: (attempt: number, max: number) => Promise<boolean>): Promise<void>;
  // ログイン処理: 2FA待機時は onRetry コールバックによりリトライ可否を制御（CLIではユーザー入力待ち）。
  // アカウントロック（コード10033）等の致命的エラーは即座に例外を送出。
  
  async disconnect(): Promise<void>;

  // マーケットデータ (簡略化)
  async getQuote(code: string): Promise<StockQuote>;
  async getHistory(code: string, options?: HistoryOptions): Promise<StockHistory[]>;
  async getDetails(code: string): Promise<StockDetails>;
  
  // 必要に応じて低レベルクライアントへのアクセス
  public client: TachibanaClient;
}
```

### データモデル

```typescript
interface StockQuote {
  code: string;
  name?: string; // 利用可能な場合
  current: number;
  open: number;
  high: number;
  low: number;
  volume: number;
  timestamp: Date;
}

interface StockHistory {
  date: string; // YYYY-MM-DD
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}
```

## CLI設計

ツール名: `tachibana` (または `tb`)

使用法:
```bash
# 開発中の実行 (tsgoでビルドしてnodeで実行)
$ npx tsgo src/cli/index.ts
$ node src/cli/index.js login -u <USER_ID> -p <PASSWORD>

# または
$ npx tsgo src/cli/index.ts && node src/cli/index.js quote 3031
```

## 型定義ドキュメント生成 (`--help-types`)

`ts-morph` を利用して、`src/sdk/lib/models.ts` などの主要な型定義ファイルから情報を抽出します。

#### 出力フォーマット (Markdown)
```markdown
## StockQuote
| プロパティ名 | 型 | 説明 |
| --- | --- | --- |
| code | string | 銘柄コード |
| current | number | 現在値 |
...
```

#### 実装詳細
- 専用のスクリプト `src/cli/commands/help-types.ts` を作成します。
- 実行時にソースコードをパースするのではなく、事前にビルドされた情報を利用するか、CLI実行時に高速にパースします（頻繁に変わるものではないため、動的パースでも許容範囲）。

## エラーハンドリング

- カスタムエラークラス: `TachibanaAuthError`, `TachibanaApiError`.
- 特定の一時的なネットワークエラーでの自動再試行（オプション）。
- CLIでの明確なエラーメッセージ（`--debug` が渡されない限り、完全なスタックトレースは表示しません）。

## セッション永続化

- セッションデータ（仮想URL、最後の `p_no`）はJSONファイルに保存されます。
- `Tachibana` クラスは、インスタンス化時または `connect()` 時に自動的にこれをロードしようとします。
- `connect()` が期限切れのセッション（または `p_no` の不一致によるエラー）を見つけた場合、認証情報が提供されていれば、新規ログインを試みます。
