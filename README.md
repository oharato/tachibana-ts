# tachibana-ts

非公式 立花証券 API SDK & CLI ツール

## 特徴
- **型安全性**: TypeScriptによる強力な型定義。
- **簡単操作**: 複雑なAPIを直感的なメソッド (`getQuote`, `getHistory`) で利用可能。
- **CLI搭載**: コマンドラインから株価チェックやニュース確認が可能。
- **セッション管理**: 自動再ログイン、2要素認証(2FA)待機時のインタラクティブリトライ機能、アカウントロック検知機能搭載。

## インストール

```bash
pnpm install
```

## CLI の使用方法

開発ツール `tsgo` を使用して実行します。

### ログイン
```bash
npx tsgo src/cli/index.ts auth login -u <USER_ID> -p <PASSWORD>
# または .env に TACHIBANA_USER_ID, TACHIBANA_PASSWORD を設定して引数省略可
```
電話番号認証など、2要素認証が必要な場合は待機状態になります。認証完了後にコンソールで `y` を入力してリトライしてください。
アカウントロック（ログイン停止）状態の場合は致命的エラーとして即座に終了します。

### 株価情報の取得
```bash
npx tsgo src/cli/index.ts quote 3031 7203
```

### ニュースの取得
```bash
npx tsgo src/cli/index.ts news 3031
```

### 履歴の取得
```bash
npx tsgo src/cli/index.ts quote history 3031 --days 10
```

### 型定義ドキュメントの表示
SDKで使用されているデータモデルの仕様を確認できます。
```bash
npx tsgo src/cli/index.ts help-types
```

## ライブラリとしての使用方法

```typescript
import { Tachibana } from './src/sdk/lib/client';

async function main() {
    // 環境変数または引数で初期化
    const client = new Tachibana({
        userId: process.env.TACHIBANA_USER_ID,
        password: process.env.TACHIBANA_PASSWORD
    });

    try {
        // 接続（セッション復元またはログイン）
        // ログイン処理において、リトライ時の挙動をカスタマイズできます（例：ユーザー入力待ち）
        // 第3引数のコールバックを省略した場合は、自動で一定回数リトライします
        await client.login(process.env.TACHIBANA_USER_ID!, process.env.TACHIBANA_PASSWORD!, async (attempt, max) => {
            console.log(`[Attempt ${attempt}/${max}] 2FA approval required.`);
            // ここでユーザー入力（Readlineなど）を待つか、単に待機(sleep)する実装を記述
            // trueを返すとリトライ、falseで中止
            await new Promise(r => setTimeout(r, 5000));
            return true; 
        });

        // 既にセッションがある場合は単に connect() でも可
        // await client.connect();

        // 株価取得
        const quote = await client.getStockQuote('3031');
        console.log(quote);

        // ニュース取得
        const news = await client.getNews('3031');
        console.log(news);

    } catch (e) {
        console.error(e);
    }
}
```

## ライセンス
ISC
