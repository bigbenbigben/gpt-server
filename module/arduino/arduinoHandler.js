// arduinoHandler.js

// AI処理パイプライン
const aiExplainAndHiragana = require("../ai/aiPipeline");

// Arduinoからの受信データを処理するハンドラをセットアップ
function setupArduinoHandler(arduino, procBus) {
    arduino.onData(async (raw) => {
        const data = String(raw).trim();
        console.log("Arduinoから受信:", data);

        try {
        // OpenAI API呼び出し & ひらがな変換
        const { reply, hira } = await aiExplainAndHiragana(data);
        console.log("AIの返答:", reply);
        console.log("ひらがな変換:", hira);

        // Arduinoへ送信
        arduino.send(hira);

        // 完了イベント通知（モック利用時に拾われる）
        procBus.emit("processed", { input: data, reply, hira });
        } catch (err) {
        console.error("AI処理エラー:", err);
        procBus.emit("processed", { input: data, error: err });
        }
    });
}

module.exports = setupArduinoHandler;
