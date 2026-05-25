import { asyncHandler } from "../utils/asyncHandler.js";
import { env } from "../config/env.js";
import { handleOAuthCallback, listIntegrationStatus, oauthStart } from "../services/integrationService.js";

export const index = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await listIntegrationStatus(req.user.id) });
});

export const status = index;

export const start = asyncHandler(async (req, res) => {
  res.json({ success: true, data: oauthStart(req.params.provider, req.user.id) });
});

export const callback = asyncHandler(async (req, res) => {
  await handleOAuthCallback({
    provider: req.params.provider,
    code: req.query.code,
    state: req.query.state
  });

  res.redirect(`${env.clientUrl}/integrations?connected=${encodeURIComponent(req.params.provider)}`);
});

export const error = asyncHandler(async (req, res) => {
  res.status(400).json({ success: false, error: { code: "OAUTH_ERROR", message: "OAuth flow could not be completed", details: req.query } });
});

export const upsert = asyncHandler(async (req, res) => {
  res.status(202).json({ success: true, data: { provider: req.body.provider, connected: false, status: "pending-configuration" } });
});
