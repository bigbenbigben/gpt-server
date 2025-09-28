// textUtils.js
const kuromoji = require("kuromoji");

// tokenizer をキャッシュして毎回辞書を読むのを避ける
let tokenizerPromise = null;
function getTokenizer() {
    if (!tokenizerPromise) {
        tokenizerPromise = new Promise((resolve, reject) => {
            kuromoji.builder({ dicPath: "node_modules/kuromoji/dict" }).build((err, tokenizer) => {
                if (err) reject(err);
                else resolve(tokenizer);
            });
        });
    }
    return tokenizerPromise;
}

// カタカナをひらがなに変換
function kataToHira(katakana) {
    return katakana.replace(/[\u30a1-\u30f6]/g, match =>
        String.fromCharCode(match.charCodeAt(0) - 0x60)
    );
}

// 漢字かな混じり文をひらがな・カタカナに変換
async function toHiragana(text) {
    const tokenizer = await getTokenizer();
    const tokens = tokenizer.tokenize(text);

    // まずカタカナに変換
    // 読みがない場合は surface_form を使う（記号や英単語など）
    const katakana = tokens.map(token => token.reading ? token.reading : token.surface_form).join('');

    // カタカナ → ひらがな
    return kataToHira(katakana);
}

module.exports = toHiragana;
