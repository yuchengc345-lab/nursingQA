export class TaskQueue {
  constructor(concurrency = 1) {
    this.concurrency = concurrency;
    this.pending = [];
    this.running = 0;
  }

  enqueue(task) {
    this.pending.push(task);
    this.drain();
  }

  async drain() {
    while (this.running < this.concurrency && this.pending.length > 0) {
      const task = this.pending.shift();
      this.running += 1;

      task()
        .catch((error) => {
          console.error('[QueueTaskError]', error);
        })
        .finally(() => {
          this.running -= 1;
          this.drain();
        });
    }
  }
}
