import { runGenerateWorkflow } from '../../../api/workflowOrchestrator.js';
import { updateJob } from './jobStore.js';

export async function processGenerateJob(job) {
  updateJob(job.id, {
    status: 'running',
    step: 'workflow_started',
    progress: 5,
  });

  try {
    const result = await runGenerateWorkflow(job.prompt, (state) => {
      updateJob(job.id, {
        status: 'running',
        ...state,
      });
    });

    updateJob(job.id, {
      status: 'completed',
      step: 'completed',
      progress: 100,
      script: result.script,
      scenes: result.scenes,
      images: result.images,
      videoUrl: result.videoUrl,
    });
  } catch (error) {
    updateJob(job.id, {
      status: 'failed',
      step: 'failed',
      error: error instanceof Error ? error.message : 'Workflow failed unexpectedly',
    });
  }
}
