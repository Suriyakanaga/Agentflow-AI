export class BaseIntegration {
  constructor(provider) {
    this.provider = provider;
  }

  ensureConnected(credentials) {
    if (!credentials?.connected) {
      const error = new Error(`${this.provider} is not connected`);
      error.code = "INTEGRATION_NOT_CONNECTED";
      throw error;
    }
  }
}
