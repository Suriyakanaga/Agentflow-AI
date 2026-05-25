export const recoveryAgent = async (error) => ({
  classification: error?.code || "TRANSIENT",
  action: ["RATE_LIMIT", "TRANSIENT", "API_FAILURE"].includes(error?.code) ? "retry_with_backoff" : "escalate"
});
