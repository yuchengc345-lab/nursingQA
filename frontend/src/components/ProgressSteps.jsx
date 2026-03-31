const STEP_LABELS = {
  queued: '任務建立中',
  workflow_started: '工作流啟動中',
  generating_script: '腳本生成中',
  splitting_scenes: '場景拆分中',
  generating_images: '圖片生成中',
  composing_video: '影片生成中',
  completed: '完成',
  failed: '失敗',
};

const ORDERED_KEYS = [
  'queued',
  'workflow_started',
  'generating_script',
  'splitting_scenes',
  'generating_images',
  'composing_video',
  'completed',
];

export default function ProgressSteps({ currentStep, progress }) {
  const currentIndex = Math.max(ORDERED_KEYS.indexOf(currentStep), 0);

  return (
    <div className="space-y-3">
      {ORDERED_KEYS.map((key, index) => {
        const done = index < currentIndex;
        const active = index === currentIndex;

        return (
          <div
            key={key}
            className={`rounded-xl border px-4 py-3 text-sm transition ${
              active
                ? 'border-fuchsia-400 bg-fuchsia-400/10 text-fuchsia-100'
                : done
                  ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-200'
                  : 'border-slate-700 bg-slate-900 text-slate-400'
            }`}
          >
            {STEP_LABELS[key]}
          </div>
        );
      })}

      <div className="mt-3 h-2 w-full rounded-full bg-slate-800">
        <div
          className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 transition-all"
          style={{ width: `${Math.max(0, Math.min(progress, 100))}%` }}
        />
      </div>
    </div>
  );
}
