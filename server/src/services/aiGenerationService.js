const makeNode = (id, type, label, position, config = {}) => ({
  id,
  type: "default",
  position,
  data: { type, label, config }
});

export const generateWorkflowFromPrompt = async (prompt) => {
  const text = prompt.toLowerCase();
  const nodes = [makeNode("trigger-1", "manualTrigger", "Manual Trigger", { x: 0, y: 80 })];
  const edges = [];
  let cursor = 1;

  const addAction = (type, label, config = {}) => {
    const id = `${type}-${cursor}`;
    nodes.push(makeNode(id, type, label, { x: cursor * 260, y: 80 }, config));
    edges.push({ id: `e-${nodes[nodes.length - 2].id}-${id}`, source: nodes[nodes.length - 2].id, target: id, animated: true });
    cursor += 1;
  };

  if (text.includes("invoice") || text.includes("extract")) {
    addAction("aiExtract", "Extract Structured Fields", { fields: ["amount", "vendor", "dueDate"] });
  }
  if (text.includes("sheet")) {
    addAction("googleSheetsAppend", "Append Row to Google Sheets", { spreadsheetId: "", range: "Sheet1!A:D" });
  }
  if (text.includes("slack")) {
    addAction("slackPostMessage", "Post Slack Message", { channel: "", message: "Workflow completed" });
  }
  if (text.includes("discord")) {
    addAction("discordPostMessage", "Post Discord Message", { channelId: "", message: "Workflow completed" });
  }
  if (text.includes("email") || text.includes("gmail") || text.includes("mail")) {
    addAction("gmailSendEmail", "Send Gmail Email", { to: "", subject: "Automation update", body: "" });
  }

  if (nodes.length === 1) {
    addAction("aiSummarize", "Summarize Request", { instruction: prompt });
    addAction("slackPostMessage", "Post Slack Message", { channel: "", message: "Summary ready" });
  }

  return {
    name: prompt.slice(0, 60) || "Generated workflow",
    description: prompt,
    trigger: { type: "manual" },
    nodes,
    edges,
    tags: ["ai-generated"],
    provider: "deterministic",
    langGraph: "not-installed"
  };
};
