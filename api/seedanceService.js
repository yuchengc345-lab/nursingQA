import { postJson } from './httpClient.js';

export async function composeVideoWithSeedance(script, images) {
  const apiKey = process.env.SEEDANCE_API_KEY;

  if (!apiKey) {
    return 'https://samplelib.com/lib/preview/mp4/sample-5s.mp4';
  }

  try {
    const url = 'https://api.seedance.example.com/v1/videos/compose';
    const payload = {
      script,
      images,
      style: 'anime',
      fps: 24,
    };

    const data = await postJson(url, payload, {
      Authorization: `Bearer ${apiKey}`,
    });

    if (!data?.video_url) {
      throw new Error('Seedance 回傳格式不完整。');
    }

    return data.video_url;
  } catch (error) {
    throw new Error(`Seedance 生成影片失敗: ${error instanceof Error ? error.message : 'unknown error'}`);
  }
}
