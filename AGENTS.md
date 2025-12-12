- プラン、ソースコードのコメント、ドキュメント、回答、コミットメッセージなどすべて日本語で書く
- tsc,ts-nodeを使わずにtsgoを使って高速化する

```
# 1. tsgoで高速コンパイル (JSファイルを生成)
npx tsgo src/sdk-generator/parser.ts

# 2. 生成されたJSをNode.jsで実行
node src/sdk-generator/parser.js
```

- npmを使わずにpnpmを使う