# Tú Proteína - Setup Instructions (ローカル実行手順)

このドキュメントでは、Tú Proteínaアプリケーションをあなたのローカル環境で実行する方法を説明します。

## 必要な環境

- Node.js v18以上
- npm (Node.jsに含まれています)
- Git (プロジェクトをクローンする場合)

## セットアップ手順

### 1. プロジェクトの取得

このプロジェクトのファイルをあなたのローカルマシンにダウンロードまたはクローンしてください。

### 2. 依存関係のインストール

プロジェクトディレクトリで以下のコマンドを実行してください：

```bash
npm install
```

これにより、必要なすべてのパッケージがインストールされます。

### 3. 環境変数の確認

`.env.local` ファイルには既にあなたのGoogle Apps Script Web App URLが設定されています：

```
GAS_WEBAPP_URL=https://script.google.com/macros/s/AKfycbwPmngFz9TNfu1nKSf4vWtA7i9zLKlZW_MITB4-vub5nx9oo-sB9erN0NqZ6IduTgiuPg/exec
```

### 4. 開発サーバーの起動

以下のコマンドを実行してください：

```bash
npm run dev
```

サーバーが起動すると、以下のようなメッセージが表示されます：

```
▲ Next.js 16.0.3 (Turbopack)
- Local:         http://localhost:3000
- Network:       http://YOUR_IP:3000

✓ Ready in XXXms
```

### 5. ブラウザでアクセス

ブラウザで以下のURLを開いてください：

```
http://localhost:3000
```

## アプリケーションの使い方

1. **Hero セクション**: トップページにメインのキャッチコピーとCTAボタンが表示されます
2. **Nosotros セクション**: プロジェクトの説明が表示されます
3. **協賛枠セクション**: 将来的にロゴを追加できるプレースホルダーが表示されます
4. **フォームセクション**: 10ステップの相談フォームが表示されます

### フォームの機能

- **ステップ1**: 基本情報（名前、会社、WhatsApp、Instagram）
- **ステップ2**: 製品タイプの選択
- **ステップ3**: フレーバーの選択（製品タイプによってスキップされる場合があります）
- **ステップ4**: 内容量の選択
- **ステップ5**: パッケージングの選択
- **ステップ6**: ラベルの選択
- **ステップ7**: ロット数の選択
- **ステップ8**: 追加オプションの選択
- **ステップ9**: 配送方法の選択
- **ステップ10**: 追加の相談事項

フォームを送信すると、データがあなたのGoogle Sheetsに自動的に追加されます。

## トラブルシューティング

### ポート3000が既に使用されている場合

別のアプリケーションがポート3000を使用している場合、以下のコマンドで別のポートを指定できます：

```bash
PORT=3001 npm run dev
```

### 依存関係のエラーが発生した場合

node_modulesを削除して再インストールしてください：

```bash
rm -rf node_modules package-lock.json
npm install
```

### フォーム送信がエラーになる場合

1. `.env.local` ファイルのGAS_WEBAPP_URLが正しいか確認してください
2. Google Apps ScriptのWeb Appが正しくデプロイされているか確認してください
3. Web Appのアクセス権限が「Anyone with the link」または「Anyone」に設定されているか確認してください

## プロジェクト構造

```
tuproteina/
├── app/
│   ├── api/submit/          # フォーム送信APIエンドポイント
│   ├── layout.tsx           # アプリケーションのレイアウト
│   ├── page.tsx             # メインページ
│   └── globals.css          # グローバルスタイル
├── components/
│   ├── form/                # フォームコンポーネント
│   ├── hero/                # Heroセクション
│   ├── layout/              # レイアウトコンポーネント
│   └── sections/            # 各セクションコンポーネント
├── lib/
│   ├── formSchema.ts        # フォームデータ型定義
│   └── stepsConfig.ts       # ステップ設定
├── .env.local               # 環境変数
└── package.json             # プロジェクト設定

```

## サポート

問題が発生した場合は、エラーメッセージのスクリーンショットを共有してください。
