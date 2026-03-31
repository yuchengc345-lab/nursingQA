import { useMemo, useRef, useState } from 'react';
import { createGenerateJob, fetchJobStatus } from '../services/apiClient.js';

const POLL_INTERVAL_MS = 1800;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const DEFAULT_STATE = {
  jobId: '',
  status: 'idle',
  step: 'idle',
  progress: 0,
  script: '',
  images: [],
  videoUrl: '',
  error: '',
};

export function useGenerateWorkflow() {
  const [state, setState] = useState(DEFAULT_STATE);
  const stopRef = useRef(false);

  const isRunning = useMemo(
    () => state.status === 'queued' || state.status === 'running',
    [state.status],
  );

  const reset = () => {
    stopRef.current = true;
    setState(DEFAULT_STATE);
  };

  const generate = async (prompt) => {
    const sanitizedPrompt = prompt.trim();
    if (sanitizedPrompt.length < 3) {
      setState((prev) => ({ ...prev, error: 'Prompt 至少需要 3 個字元。' }));
      return;
    }

    stopRef.current = false;
    setState((prev) => ({
      ...prev,
      status: 'queued',
      step: 'queued',
      progress: 3,
      error: '',
      videoUrl: '',
      images: [],
      script: '',
    }));

    try {
      const job = await createGenerateJob(sanitizedPrompt);
      setState((prev) => ({ ...prev, jobId: job.id, status: job.status, step: 'queued' }));

      while (!stopRef.current) {
        const jobState = await fetchJobStatus(job.id);

        setState((prev) => ({
          ...prev,
          jobId: jobState.id,
          status: jobState.status,
          step: jobState.step,
          progress: jobState.progress ?? prev.progress,
          script: jobState.script || prev.script,
          images: jobState.images || prev.images,
          videoUrl: jobState.videoUrl || prev.videoUrl,
          error: jobState.error || '',
        }));

        if (jobState.status === 'completed' || jobState.status === 'failed') {
          break;
        }

        await sleep(POLL_INTERVAL_MS);
      }
    } catch (error) {
      setState((prev) => ({
        ...prev,
        status: 'failed',
        error: error instanceof Error ? error.message : '流程執行失敗。',
      }));
    }
  };

  return {
    state,
    isRunning,
    generate,
    reset,
  };
}
