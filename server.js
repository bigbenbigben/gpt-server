// server.js

// 必要なモジュールのインポート
require("dotenv").config(); // .envファイルから環境変数を読み込む

// Expressフレームワーク
const express = require("express");

// Arduinoシリアル通信モジュール
const createArduino = require("./module/arduino/arduino");

// Arduino用イベントハンドラ
const setupArduinoHandler = require("./module/arduino/arduinoHandler");

// モック処理用モジュール
const setupMockInput = require("./module/mock/mockInput");

// 共通イベントバス
const procBus = require("./module/common/eventBus");

// Expressアプリケーションの設定
const app = express();
const port = 3000;

// Arduino接続
const arduino = createArduino("/dev/serial0", 115200);

// Mockモードの判定
const isMock = process.argv.includes("--mock")

// Arduino受信ハンドラ設定
setupArduinoHandler(arduino, procBus);

// モック時だけCLIからの入力を受け付ける
if (isMock) {
    setupMockInput(arduino, procBus);
}

// APIエンドポイント
app.get("/", (req, res) => {
    res.send("Node.jsサーバー稼働中");
});

app.listen(port, () => {
    console.log(`Server http://localhost:${port} (MOCK=${process.env.MOCK || 0})`);
});
