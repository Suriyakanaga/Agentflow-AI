import { api } from "./api";

export const workflowService = {
  async dashboard() {
    const { data } = await api.get("/workflows/dashboard");
    return data.data;
  },
  async list() {
    const { data } = await api.get("/workflows");
    return data.data;
  },
  async generate(prompt) {
    const { data } = await api.post("/workflows/generate", { prompt });
    return data.data;
  },
  async create(payload) {
    const { data } = await api.post("/workflows", payload);
    return data.data;
  },
  async execute(id, input = {}) {
    const { data } = await api.post(`/workflows/${id}/execute`, { input });
    return data.data;
  }
};
