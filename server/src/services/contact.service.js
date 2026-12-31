import { Resend } from "resend";

import { config } from "../config/env.js";

export const sendContactEmail = async ({
  name,
  email,
  subject,
  message,
}) => {
  if (!config.resendApiKey || !config.contactReceiverEmail) {
    throw new Error("Contact email service is not configured.");
  }

  const resend = new Resend(config.resendApiKey);

  const { data, error } = await resend.emails.send({
    from: "Portfolio Contact <onboarding@resend.dev>",
    to: [config.contactReceiverEmail],
    replyTo: email,
    subject: `Portfolio Contact: ${subject}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject}`,
      "",
      "Message:",
      message,
    ].join("\n"),
  });

  if (error) {
    throw new Error(`Email delivery failed: ${error.message}`);
  }

  return data;
};
