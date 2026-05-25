export class FallbackQueue {
  constructor() {
    this.jobs = [];
  }

  async add(name, payload) {
    const job = { id: `${Date.now()}-${this.jobs.length}`, name, payload, status: "queued" };
    this.jobs.push(job);
    return job;
  }
}
