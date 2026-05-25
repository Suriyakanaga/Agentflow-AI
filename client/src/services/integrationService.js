import { api } from "./api";

export const integrationService = {
  async status() {
    const { data } = await api.get("/integrations/status");
    return data.data;
  },

  async startOAuth(provider) {
    const { data } = await api.get(`/integrations/oauth/${provider}/start`);
    return data.data;
  }
};
