import { BaseIntegration } from "./baseIntegration.js";

export class SlackIntegration extends BaseIntegration {
  constructor() {
    super("slack");
  }

  async postMessage(credentials, payload) {
    this.ensureConnected(credentials);
    return { provider: this.provider, posted: true, payload };
  }
}
