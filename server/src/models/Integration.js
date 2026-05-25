import mongoose from "mongoose";

const integrationSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    provider: {
      type: String,
      enum: ["gmail", "slack", "google-sheets", "discord", "openrouter", "gemini"],
      required: true
    },
    connected: { type: Boolean, default: false },
    scopes: { type: [String], default: [] },
    encryptedAccessToken: String,
    encryptedRefreshToken: String,
    expiresAt: Date,
    lastError: String
  },
  { timestamps: true }
);

integrationSchema.index({ owner: 1, provider: 1 }, { unique: true });

export const Integration =
  mongoose.models.Integration || mongoose.model("Integration", integrationSchema);
