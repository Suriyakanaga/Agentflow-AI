import { api } from "./api";

export const notificationService = {
  async list() {
    const { data } = await api.get("/notifications");
    return data.data;
  }
};
