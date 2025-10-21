# マインスイーパー (TypeScript + React + Storybook)

React 18とTypeScriptで構築されたマインスイーパーゲームです。機能別のモジュラーアーキテクチャを採用しています。

## デモプレイ
https://yunbow.github.io/react-game-minesweeper/demo/

## 主要機能

### 操作方法
- **左クリック**: セルを開く
- **右クリック**: 旗を設置/削除
- **リセットボタン**: ゲームをリセット
- **難易度ボタン**: 難易度を変更してゲームをリセット

### ゲーム機能
- 3つの難易度選択（初級・中級・上級）
- セルのクリックで地雷探索
- 右クリックでの旗設置
- タイマー機能
- 地雷カウンター
- 勝敗判定とゲーム状態管理
- 初回クリック保護（最初のクリックで地雷を配置）
- 空セルの自動展開

## 技術スタック

- **React 18** - UIライブラリ
- **TypeScript** - プログラミング言語
- **Storybook 7** - コンポーネント開発・ドキュメント
- **CSS Modules** - スタイリング
- **Vite** - ビルドツール

## プロジェクト構造

```
src/
├── features/                   # 機能別モジュール
│   └── minesweeper/            # マインスイーパー機能
│       ├── components/         # 機能専用コンポーネント
│       │   ├── Cell/           # ゲームセル
│       │   ├── GameHeader/     # ゲームヘッダー
│       │   ├── DifficultySelector/ # 難易度選択
│       │   └── GameBoard/      # ゲームボード
│       ├── Minesweeper/        # 機能ルートコンポーネント
│       ├── useMinesweeper.ts   # ゲーム状態管理フック
│       ├── gameUtils.ts        # ゲームロジック関数
│       └── types.ts            # 機能固有の型定義
├── components/                 # 共通UIコンポーネント
│   ├── Button/                 # 操作ボタン
│   └── Display/                # デジタル表示
├── stories/                    # Storybook用ストーリー
├── Config.ts                   # 設定値
├── App.tsx                     # メインアプリ
└── main.tsx                    # エントリーポイント
```

## スクリプト

```bash
# セットアップ
npm install

# 開発サーバー起動
npm run dev

# ビルド
npm run build

# プレビュー
npm run preview

# Storybook起動
npm run storybook

# Storybook ビルド
npm run build-storybook
```

## ライセンス

MIT License