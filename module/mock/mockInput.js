// mockInput.js

// モック用モジュール関連
// モック入力用CLIインターフェース
const readline = require("readline");
const procBus = require("../common/eventBus");

// Arduinoインターフェース（モック版）
function setupMockInput(arduino, procBus) {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    // プロンプトを " > " に設定して改行後に出す
    rl.setPrompt("モック > ");
    setTimeout(() => rl.prompt(), 0);

    rl.prompt();
    rl.on("line", async (line) => {
        const input = line.trim();
        if (!input) { rl.prompt(); return; }

        try {
        // onData処理が終わるのを待つ
        const done = new Promise((resolve) => {
            procBus.once("processed", resolve);
        });

        // ここで onData が必ず走る（実機と同じ経路）
        if (typeof arduino._inject === "function") {
            arduino._inject(input);
        }

        const result = await done; // { input, reply, hira } が返ってくる想定
        if (result.error) {
            console.error("完了待ち中にエラー:", result.error);
        } else {
            console.log("[完了] 送信済みひらがな:", result.hira);
        }
        } catch (err) {
        console.error("CLI側エラー:", err);
        }
        rl.prompt();
    });
}

module.exports = setupMockInput;