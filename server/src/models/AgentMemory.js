import mongoose from "mongoose";

const agentMemorySchema = new mongoose.Schema(
  {
    workflow: { type: mongoose.Schema.Types.ObjectId, ref: "Workflow", index: true },
    execution: { type: mongoose.Schema.Types.ObjectId, ref: "Execution", index: true },
    agent: { type: String, required: true },
    key: { type: String, required: true },
    value: { type: Object, default: {} },
    confidence: { type: Number, min: 0, max: 1, default: 0.5 }
  },
  { timestamps: true }
);

export const AgentMemory =
  mongoose.models.AgentMemory || mongoose.model("AgentMemory", agentMemorySchema);
