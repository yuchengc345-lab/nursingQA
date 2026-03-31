import { postJson } from './httpClient.js';

export async function generateImageWithNanoBanana(scene, index) {
  const apiKey = process.env.NANO_BANANA_API_KEY;

  if (!apiKey) {
    return `https://picsum.photos/seed/nano-banana-${index + 1}/1024/576`;
  }

  try {
    const url = 'https://api.nanobanana.example.com/v1/images';
    const payload = {
      prompt: `Anime style cinematic frame: ${scene}`,
      aspect_ratio: '16:9',
      quality: 'high',
    };

    const data = await postJson(url, payload, {
      Authorization: `Bearer ${apiKey}`,
    });

    if (!data?.image_url) {
      throw new Error('Nano Banana 回傳格式不完整。');
    }

    return data.image_url;
  } catch (error) {
    throw new Error(`Nano Banana 生成圖片失敗: ${error instanceof Error ? error.message : 'unknown error'}`);
  }
}
