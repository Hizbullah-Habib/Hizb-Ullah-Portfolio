import dotenv from "dotenv";

dotenv.config();

const requiredEnvironmentVariables = ["CLIENT_URL"];

for (const variable of requiredEnvironmentVariables) {
  if (!process.env[variable]) {
    throw new Error(`Missing required environment variable: ${variable}`);
  }
}

export const config = Object.freeze({
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 5000,
  clientUrl: process.env.CLIENT_URL,
  isProduction: process.env.NODE_ENV === "production",
});
