import { useState } from 'react';
import ProgressSteps from './components/ProgressSteps.jsx';
import { useGenerateWorkflow } from './hooks/useGenerateWorkflow.js';

export default function App() {
  const [prompt, setPrompt] = useState('一位少女與機器貓在東京夜空冒險');
  const { state, isRunning, generate, reset } = useGenerateWorkflow();

  const onSubmit = async (event) => {
    event.preventDefault();
    await generate(prompt);
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100">
      <div className="mx-auto grid w-full max-w-6xl gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl">
          <h1 className="mb-2 text-2xl font-bold">AI 動畫生成工作流</h1>
          <p className="mb-6 text-sm text-slate-400">輸入主題，系統會自動生成腳本、圖片並合成影片。</p>

          <form onSubmit={onSubmit} className="space-y-4">
            <textarea
              className="h-36 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm outline-none ring-fuchsia-500 placeholder:text-slate-500 focus:ring-2"
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="例如：未來東京、機械貓、友情與冒險"
              disabled={isRunning}
            />

            <div className="grid grid-cols-2 gap-3">
              <button
                type="submit"
                disabled={isRunning}
                className="rounded-xl bg-gradient-to-r from-cyan-500 to-fuchsia-500 px-4 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isRunning ? '生成中...' : '開始生成'}
              </button>
              <button
                type="button"
                onClick={reset}
                disabled={isRunning}
                className="rounded-xl border border-slate-600 bg-slate-900 px-4 py-3 font-semibold text-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
              >
                清除
              </button>
            </div>
          </form>

          <div className="mt-4 text-xs text-slate-400">Job ID：{state.jobId || '-'}</div>
          {state.error && (
            <div className="mt-3 rounded-lg border border-red-400/50 bg-red-500/10 p-3 text-sm text-red-200">
              {state.error}
            </div>
          )}

          {state.script && (
            <div className="mt-6">
              <h3 className="mb-2 text-sm font-semibold text-slate-200">生成腳本（預覽）</h3>
              <pre className="max-h-52 overflow-auto rounded-xl border border-slate-700 bg-slate-950 p-3 text-xs text-slate-300">
                {state.script}
              </pre>
            </div>
          )}
        </section>

        <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl">
          <h2 className="text-lg font-semibold">工作流進度</h2>
          <p className="text-sm text-slate-400">狀態：{state.status}</p>
          <ProgressSteps currentStep={state.step} progress={state.progress} />

          {state.images.length > 0 && (
            <div>
              <h3 className="mb-2 text-sm font-semibold">場景圖片</h3>
              <div className="grid grid-cols-2 gap-2">
                {state.images.map((url) => (
                  <img
                    key={url}
                    src={url}
                    alt="scene"
                    className="aspect-video w-full rounded-lg border border-slate-700 object-cover"
                  />
                ))}
              </div>
            </div>
          )}

          {state.videoUrl && (
            <div className="space-y-3 border-t border-slate-700 pt-4">
              <h3 className="text-base font-semibold">最終影片</h3>
              <video className="w-full rounded-xl border border-slate-700" controls src={state.videoUrl} />
              <a className="text-sm text-cyan-300 underline" href={state.videoUrl} target="_blank" rel="noreferrer">
                在新分頁開啟影片
              </a>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
