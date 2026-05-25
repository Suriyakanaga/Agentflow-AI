import { create } from "zustand";

export const useExecutionStore = create((set) => ({
  executions: [],
  timeline: [],
  setExecutions: (executions) => set({ executions }),
  addTimelineEvent: (event) => set((state) => ({ timeline: [...state.timeline, event] }))
}));
