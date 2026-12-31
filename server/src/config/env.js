import dotenv from "dotenv";

dotenv.config();

const requiredEnvironmentVariables = ["CLIENT_URL"];

for (const variable of requiredEnvironmentVariables) {
  if (!process.env[variable]) {
    throw new Error(`Missing required environment variable: ${variable}`);
  }
}

const clientUrls = process.env.CLIENT_URL
  .split(",")
  .map((url) => url.trim())
  .filter(Boolean);

if (clientUrls.length === 0) {
  throw new Error("At least one valid CLIENT_URL must be configured.");
}

export const config = Object.freeze({
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 5000,
  clientUrl: clientUrls[0],
  clientUrls,
  resendApiKey: process.env.RESEND_API_KEY,
  contactReceiverEmail: process.env.CONTACT_RECEIVER_EMAIL,
  isProduction: process.env.NODE_ENV === "production",
});
