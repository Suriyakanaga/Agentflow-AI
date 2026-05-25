export const monitoringAgent = async (event) => ({
  ...event,
  observedAt: new Date().toISOString()
});
