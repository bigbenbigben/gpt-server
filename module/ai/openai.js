// openai.js

const OpenAI = require("openai");
// process.env.変数名 で取得
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function askOpenAI(prompt) {
    // システム文
    const systemPrompt = `
    【ルール】
    あなたはユーザーの入力言語に合わせて100文字以内で返答するアシスタントです。
    - ユーザーが英語で書いたら英語で答える
    - ユーザーが日本語で書いたら日本語で答える
    - 言語を変えたり翻訳したりしない（ユーザーが明示した場合を除く）

    【目的】
    ユーザーが使った言語で自然に会話を続けること。
    `;
    const response = await client.chat.completions.create({
        model: "gpt-4o-mini",   // 軽量モデル例
        messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: prompt }
        ],
    });
    return response.choices[0].message.content;
}

module.exports = askOpenAI;
