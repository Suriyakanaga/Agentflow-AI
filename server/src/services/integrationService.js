import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { isMemoryDb } from "../config/db.js";
import { Integration } from "../models/Integration.js";
import { encryptSecret } from "../utils/crypto.js";
import { AppError } from "../utils/errors.js";
import { memoryStore } from "./memoryStore.js";

const supportedOAuthProviders = ["gmail", "slack", "google-sheets", "discord"];
const googleProviders = ["gmail", "google-sheets"];
const googleScopes = {
  gmail: [
    "https://www.googleapis.com/auth/gmail.send",
    "https://www.googleapis.com/auth/gmail.readonly"
  ],
  "google-sheets": ["https://www.googleapis.com/auth/spreadsheets"]
};

const publicIntegration = (provider, integration) => ({
  provider,
  connected: Boolean(integration?.connected),
  status: integration?.connected ? "connected" : "disconnected",
  scopes: integration?.scopes || [],
  expiresAt: integration?.expiresAt || null,
  lastError: integration?.lastError || null
});

export const listIntegrationStatus = async (userId) => {
  const integrations = isMemoryDb()
    ? memoryStore.findMany("integrations", (integration) => String(integration.owner) === String(userId))
    : await Integration.find({ owner: userId });

  return supportedOAuthProviders.map((provider) => {
    const integration = integrations.find((record) => record.provider === provider);
    return publicIntegration(provider, integration);
  });
};

const redirectUriFor = (provider) => `${env.googleRedirectBaseUrl}/${provider}/callback`;

export const oauthStart = (provider, userId) => {
  if (!supportedOAuthProviders.includes(provider)) {
    return {
      provider,
      configured: false,
      message: "Unsupported integration provider."
    };
  }

  if (!googleProviders.includes(provider)) {
    return {
      provider,
      configured: false,
      message: `${provider} OAuth is planned, but only Google OAuth is wired right now.`
    };
  }

  if (!env.googleClientId || !env.googleClientSecret) {
    return {
      provider,
      configured: false,
      message: "Google OAuth client credentials are missing in server/.env."
    };
  }

  const state = jwt.sign({ provider, userId }, env.jwtSecret, { expiresIn: "10m" });
  const params = new URLSearchParams({
    client_id: env.googleClientId,
    redirect_uri: redirectUriFor(provider),
    response_type: "code",
    scope: googleScopes[provider].join(" "),
    access_type: "offline",
    prompt: "consent",
    state
  });

  return {
    provider,
    configured: true,
    url: `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`
  };
};

const storeIntegrationTokens = async ({ userId, provider, scopes, tokenData }) => {
  const patch = {
    owner: userId,
    provider,
    connected: true,
    scopes,
    encryptedAccessToken: tokenData.access_token ? encryptSecret(tokenData.access_token) : undefined,
    encryptedRefreshToken: tokenData.refresh_token ? encryptSecret(tokenData.refresh_token) : undefined,
    expiresAt: tokenData.expires_in ? new Date(Date.now() + tokenData.expires_in * 1000) : undefined,
    lastError: ""
  };

  if (isMemoryDb()) {
    const existing = memoryStore.findOne(
      "integrations",
      (integration) => String(integration.owner) === String(userId) && integration.provider === provider
    );

    return existing
      ? memoryStore.update("integrations", existing._id, patch)
      : memoryStore.create("integrations", patch);
  }

  return Integration.findOneAndUpdate({ owner: userId, provider }, patch, {
    upsert: true,
    new: true,
    setDefaultsOnInsert: true
  });
};

export const handleOAuthCallback = async ({ provider, code, state }) => {
  if (!code || !state) {
    throw new AppError("OAuth callback is missing code or state", 400, "OAUTH_CALLBACK_INVALID");
  }

  let decoded;
  try {
    decoded = jwt.verify(state, env.jwtSecret);
  } catch {
    throw new AppError("OAuth state is invalid or expired", 400, "OAUTH_STATE_INVALID");
  }

  if (decoded.provider !== provider || !googleProviders.includes(provider)) {
    throw new AppError("OAuth provider mismatch", 400, "OAUTH_PROVIDER_MISMATCH");
  }

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: env.googleClientId,
      client_secret: env.googleClientSecret,
      redirect_uri: redirectUriFor(provider),
      grant_type: "authorization_code"
    })
  });

  const tokenData = await response.json();

  if (!response.ok) {
    throw new AppError(
      tokenData.error_description || tokenData.error || "Google OAuth token exchange failed",
      400,
      "OAUTH_TOKEN_EXCHANGE_FAILED"
    );
  }

  const integration = await storeIntegrationTokens({
    userId: decoded.userId,
    provider,
    scopes: googleScopes[provider],
    tokenData
  });

  return publicIntegration(provider, integration);
};
