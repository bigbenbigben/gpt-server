// aiPipeline.js

const askOpenAI   = require("./openai");
const toHiragana = require("../text/textUtils");

async function aiExplainAndHiragana(input) {
    // OpenAIに問い合わせ
    const reply = await askOpenAI(`次の文に回答して: ${input}`);

    // 帰ってきた漢字仮名交じり文をひらがなに変換
    const hira = await toHiragana(reply);

    return { reply, hira };
}

module.exports = aiExplainAndHiragana;
