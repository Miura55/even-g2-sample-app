# Even G2 サンプルアプリ

Even Hub SDK を使って、Even G2 にテキストを表示し、タップを受け取るサンプルです。Vite と TypeScript で動作します。文字起こしは未実装です。

## シミュレーターで起動

Node.js 20.19 以降の 20.x、または 22.12 以降が必要です。プロジェクトのルートで依存関係をインストールし、開発サーバーを起動します。

```sh
npm ci
npm run dev
```

別のターミナルでシミュレーターを起動します。インストール済みなら最初のコマンドは省略できます。Vite が別のポートを表示した場合は、その URL を指定してください。

```sh
npm install -g @evenrealities/evenhub-simulator
evenhub-simulator http://localhost:5173
```

シミュレーターのメガネ表示に `Hello from G2!` が出たら、**Click** でカウンターが増え、**Double Click** で終了確認が表示されます。実機で試す場合は、Even Realities アプリから QR コードで開きます。[公式クイックスタート](https://hub.evenrealities.com/docs/get-started/quickstart/first-app)

## タップイベントを調べる

[src/main.ts](src/main.ts) では、`onEvenHubEvent` に届く `sysEvent` を処理します。単押しの `CLICK_EVENT` は値が `0` で、`sysEvent` があっても `eventType` が省略されることがあります。ダブルクリックの値は `3` です。[公式テンプレートの入力処理](https://github.com/even-realities/evenhub-templates#handling-input)

入力を切り分けるときは、シミュレーターを `RUST_LOG=debug evenhub-simulator http://localhost:5173` で起動します。ターミナルの `inject_input` は入力の注入を示します。アプリへの到達を確認するには、`onEvenHubEvent` の先頭で `console.log(event)` を出力し、シミュレーター内の WebView の開発者コンソールで確認します。[シミュレーターのデバッグ手順](https://hub.evenrealities.com/docs/test/simulator#debugging)

## 文字起こしを追加する場合

1. [app.json](app.json) の `permissions` に `g2-microphone` を追加します。
2. 起動画面の作成に成功した後、単押しで `bridge.audioControl(true, AudioInputSource.Glasses)` と `bridge.audioControl(false)` を切り替えます。
3. `onEvenHubEvent` で `event.audioEvent.audioPcm` を受け取り、音声認識エンジンに渡します。音声は 16 kHz、モノラル、符号付き 16 ビットのリトルエンディアン PCM です。
4. 認識結果を `textContainerUpgrade()` で表示します。クラウド API を使う場合は、接続先に合わせて `network` 権限の `whitelist` を設定します。

シミュレーターではホスト PC のマイクを使えます。入力デバイスの一覧は `evenhub-simulator --list-audio-input-devices` で確認できます。公式テンプレートには音声の取り込みと表示の実装があり、音声認識エンジンを接続する箇所が用意されています。[シミュレーターの音声入力](https://hub.evenrealities.com/docs/test/simulator#audio) · [公式の文字起こしテンプレート](https://github.com/even-realities/evenhub-templates/tree/main/asr)

## ビルド

```sh
npm run build
```

TypeScript の型チェックを行い、成果物を `dist/` に出力します。
