import { BaseIntegration } from "./baseIntegration.js";

export class GoogleSheetsIntegration extends BaseIntegration {
  constructor() {
    super("google-sheets");
  }

  async appendRow(credentials, payload) {
    this.ensureConnected(credentials);
    return { provider: this.provider, appended: true, payload };
  }
}
