import http from "http";
import { createApp } from "./app.js";
import { connectDb } from "./config/db.js";
import { env } from "./config/env.js";
import { initSocket } from "./config/socket.js";

const app = createApp();
const server = http.createServer(app);

const start = async () => {
  const dbStatus = await connectDb();
  await initSocket(server, env.clientUrl);

  server.listen(env.port, () => {
    console.log(`Agentflow_AI API listening on port ${env.port}`);
    console.log(`Database mode: ${dbStatus.connected ? "mongodb" : dbStatus.fallback}`);
    if (dbStatus.reason) console.log(`Database note: ${dbStatus.reason}`);
  });
};

start().catch((error) => {
  console.error("Failed to start server", error);
  process.exit(1);
});
