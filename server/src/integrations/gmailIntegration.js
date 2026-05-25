import { BaseIntegration } from "./baseIntegration.js";

export class GmailIntegration extends BaseIntegration {
  constructor() {
    super("gmail");
  }

  async sendMail(credentials, payload) {
    this.ensureConnected(credentials);
    return { provider: this.provider, sent: true, payload };
  }
}
