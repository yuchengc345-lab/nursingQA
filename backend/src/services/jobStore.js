const jobs = new Map();

function timestamp() {
  return new Date().toISOString();
}

export function createJob(id, prompt) {
  const now = timestamp();

  const job = {
    id,
    prompt,
    status: 'queued',
    step: 'queued',
    progress: 0,
    script: '',
    scenes: [],
    images: [],
    videoUrl: '',
    error: '',
    timeline: [
      {
        step: 'queued',
        progress: 0,
        at: now,
      },
    ],
    createdAt: now,
    updatedAt: now,
  };

  jobs.set(id, job);
  return job;
}

export function getJob(id) {
  return jobs.get(id) || null;
}

export function updateJob(id, patch) {
  const current = jobs.get(id);
  if (!current) return null;

  const next = {
    ...current,
    ...patch,
    updatedAt: timestamp(),
  };

  if (patch.step || patch.progress !== undefined) {
    next.timeline = [
      ...current.timeline,
      {
        step: patch.step || current.step,
        progress: patch.progress ?? current.progress,
        at: timestamp(),
      },
    ].slice(-30);
  }

  jobs.set(id, next);
  return next;
}
