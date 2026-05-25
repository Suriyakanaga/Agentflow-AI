export const executionAgent = async (node, context) => ({
  nodeId: node.id,
  output: { ok: true, simulated: true, nodeType: node.data?.type },
  context
});
