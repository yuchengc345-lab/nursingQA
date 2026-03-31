import { generateScriptWithGemini } from './geminiService.js';
import { generateImageWithNanoBanana } from './nanoBananaService.js';
import { composeVideoWithSeedance } from './seedanceService.js';

function splitScriptIntoScenes(script) {
  return script
    .split(/\n+/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .slice(0, 8);
}

export async function runGenerateWorkflow(prompt, onProgress) {
  onProgress({ step: 'generating_script', progress: 20 });
  const script = await generateScriptWithGemini(prompt);

  onProgress({ step: 'splitting_scenes', progress: 35, script });
  const scenes = splitScriptIntoScenes(script);

  if (scenes.length === 0) {
    throw new Error('No scenes generated from script');
  }

  const images = [];
  for (let index = 0; index < scenes.length; index += 1) {
    onProgress({
      step: 'generating_images',
      progress: 35 + Math.floor(((index + 1) / scenes.length) * 45),
      script,
      scenes,
      images,
      currentScene: index + 1,
      totalScenes: scenes.length,
    });

    const imageUrl = await generateImageWithNanoBanana(scenes[index], index);
    images.push(imageUrl);
  }

  onProgress({
    step: 'composing_video',
    progress: 90,
    script,
    scenes,
    images,
  });

  const videoUrl = await composeVideoWithSeedance(script, images);

  return { script, scenes, images, videoUrl };
}
