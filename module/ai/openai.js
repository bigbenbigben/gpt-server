// openai.js

const OpenAI = require("openai");
// process.env.変数名 で取得
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function askOpenAI(prompt) {
    // システム文
    const systemPrompt = "あなたは親切で80文字以内で簡潔に答えるアシスタントです。";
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
