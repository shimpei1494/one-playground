# one-playground

One（https://onestack.dev）でクロスプラットフォームアプリを試すリポジトリです。

- `one-memo/`: 小さなメモアプリ。`cd one-memo && one dev` で起動します（One 3.20.1で確認）。
- `one-photo-log/`: 写真付きの記録アプリ。写真の選択と撮影、画面遷移、端末への保存を試します。`cd one-photo-log && one dev` で起動します（One 3.20.1で確認）。

iPhoneシミュレーターで動かすときは、`one dev --target ios-simulator` の前に `export DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer` を実行します。
