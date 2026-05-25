import { plannerAgent } from "./plannerAgent.js";

export const detectLangGraph = async () => {
  try {
    await import("@langchain/langgraph");
    return "available";
  } catch {
    return "not-installed";
  }
};

export const orchestrateWorkflow = async (workflow) => ({
  langGraph: await detectLangGraph(),
  plan: await plannerAgent(workflow)
});
