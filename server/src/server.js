import app from "./app.js";
import { config } from "./config/env.js";

const server = app.listen(config.port, () => {
  console.log("----------------------------------------");
  console.log("Portfolio Backend API");
  console.log("----------------------------------------");
  console.log(`Environment: ${config.nodeEnv}`);
  console.log(`Server: http://localhost:${config.port}`);
  console.log(`Health: http://localhost:${config.port}/api/health`);
  console.log("----------------------------------------");
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${config.port} is already in use.`);
  } else {
    console.error("Server startup error:", error.message);
  }

  process.exit(1);
});
