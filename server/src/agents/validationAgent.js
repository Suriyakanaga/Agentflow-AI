export const validationAgent = async (result) => ({
  valid: Boolean(result?.output?.ok),
  missingFields: []
});
