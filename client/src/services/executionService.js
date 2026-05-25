import { api } from "./api";

export const executionService = {
  async list() {
    const { data } = await api.get("/executions");
    return data.data;
  },
  async timeline(id) {
    const { data } = await api.get(`/executions/${id}/timeline`);
    return data.data;
  }
};
