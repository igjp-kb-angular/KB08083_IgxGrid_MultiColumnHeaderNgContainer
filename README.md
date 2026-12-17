# IgxGrid – ng-container を使った複数列ヘッダ定義方法

ヘッダー用の JSON データから、IgxGrid の複数列ヘッダー (列グループ) を組み立てるサンプルです。
データの `children` プロパティの有無で、`igx-column` (列) と `igx-column-group` (列グループ) を使い分けて、3 階層のヘッダーを定義します。
このサンプルでは、`ng-container` の中で、Angular の制御フロー (`@for` と `@if`) を使って、この JSON データから列を生成しています。

詳しい解説は、KB 記事「[IgxGrid – ng-container を使った複数列ヘッダ定義方法](https://kb.jp.infragistics.com/?p=8083)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): 複数列ヘッダーを表す JSON データ `headerData` を用意しています。子を持つ項目が、列グループになります。
- [src/app/home/home.html](src/app/home/home.html): `@for` と `@if` で `headerData` をたどり、`igx-column` と `igx-column-group` を生成しています。
- [src/app/data.ts](src/app/data.ts): グリッドに表示するデータです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
