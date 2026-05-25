export const plannerAgent = async (workflow) => ({
  order: workflow.nodes?.map((node) => node.id) || [],
  confidence: workflow.nodes?.length ? 0.78 : 0.25
});
