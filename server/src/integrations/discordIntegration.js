import { BaseIntegration } from "./baseIntegration.js";

export class DiscordIntegration extends BaseIntegration {
  constructor() {
    super("discord");
  }

  async postMessage(credentials, payload) {
    this.ensureConnected(credentials);
    return { provider: this.provider, posted: true, payload };
  }
}
