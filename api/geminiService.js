import { postJson } from './httpClient.js';

export async function generateScriptWithGemini(prompt) {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';

  if (!apiKey) {
    return `Scene 1: 在未來城市的夜晚，主角收到一封神祕訊息，決定展開冒險。\nScene 2: 主角與夥伴在街頭追逐無人機，發現背後有巨大陰謀。\nScene 3: 最終在高塔頂端對決，主角守護了城市與友情。\n(提示主題: ${prompt})`;
  }

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    const payload = {
      contents: [
        {
          parts: [
            {
              text: `你是動畫編劇，請根據主題寫出 3-6 個場景的動畫分鏡腳本。主題：${prompt}`,
            },
          ],
        },
      ],
    };

    const data = await postJson(url, payload);
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      throw new Error('Gemini 回傳格式不完整。');
    }

    return text;
  } catch (error) {
    throw new Error(`Gemini 生成腳本失敗: ${error instanceof Error ? error.message : 'unknown error'}`);
  }
}
