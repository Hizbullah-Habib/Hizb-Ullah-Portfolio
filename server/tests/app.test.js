import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";

import { createApp } from "../src/app.js";

describe("Portfolio API", () => {
  let server;
  let baseUrl;
  let receivedContact;
  let app;

  const fakeEmailService = async (contact) => {
    receivedContact = contact;
    return { id: "test-email-id" };
  };

  before(async () => {
    receivedContact = null;
    app = createApp({ emailService: fakeEmailService });

    server = app.listen(0, "127.0.0.1");

    await new Promise((resolve, reject) => {
      server.once("listening", resolve);
      server.once("error", reject);
    });

    const address = server.address();
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  after(async () => {
    if (server) {
      await new Promise((resolve, reject) => {
        server.close((error) => {
          if (error) reject(error);
          else resolve();
        });
      });
    }
  });

  it("should return 200 from the health endpoint", async () => {
    const response = await fetch(`${baseUrl}/api/health`);
    const result = await response.json();

    assert.equal(response.status, 200);
    assert.equal(result.success, true);
    assert.equal(result.message, "Portfolio API is running.");
    assert.equal(result.data.environment, "development");
    assert.ok(result.data.timestamp);
  });

  it("should return 200 from the versioned health endpoint", async () => {
    const response = await fetch(`${baseUrl}/api/v1/health`);
    const result = await response.json();

    assert.equal(response.status, 200);
    assert.equal(result.success, true);
    assert.equal(result.message, "Portfolio API is running.");
    assert.equal(result.data.environment, "development");
    assert.ok(result.data.timestamp);
  });

  it("should return 404 for an unknown route", async () => {
    const response = await fetch(`${baseUrl}/api/unknown`);
    const data = await response.json();

    assert.equal(response.status, 404);
    assert.equal(data.success, false);
  });

  it("should include Helmet security headers", async () => {
    const response = await fetch(`${baseUrl}/api/health`);

    assert.equal(
      response.headers.get("x-content-type-options"),
      "nosniff",
    );
  });

  it("should allow requests from the configured frontend origin", async () => {
    const response = await fetch(`${baseUrl}/api/health`, {
      headers: {
        Origin: "http://localhost:5173",
      },
    });

    assert.equal(response.status, 200);
    assert.equal(
      response.headers.get("access-control-allow-origin"),
      "http://localhost:5173",
    );
  });
  it("should not grant CORS access to an untrusted frontend origin", async () => {
    const response = await fetch(`${baseUrl}/api/health`, {
      headers: {
        Origin: "https://untrusted.example",
      },
    });

    assert.equal(response.status, 200);
    assert.equal(
      response.headers.get("access-control-allow-origin"),
      null,
    );
  });

  it("should reject JSON payloads larger than 10kb", async () => {
    const response = await fetch(`${baseUrl}/api/health`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ data: "x".repeat(11 * 1024) }),
    });

    const data = await response.json();

    assert.equal(response.status, 413);
    assert.equal(data.success, false);
    assert.equal(data.message, "Request body exceeds the 10KB limit.");
  });

  it("should reject malformed JSON", async () => {
    const response = await fetch(`${baseUrl}/api/health`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: '{"invalid":',
    });

    const data = await response.json();

    assert.equal(response.status, 400);
    assert.equal(data.success, false);
    assert.equal(data.message, "Request body contains invalid JSON.");
  });

  // Contact API Tests

  it("should send an email for valid contact data", async () => {
    const response = await fetch(`${baseUrl}/api/v1/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: "Hizb Ullah",
        email: "hizb@example.com",
        subject: "Project Inquiry",
        message: "I would like to discuss a software project.",
      }),
    });

    const result = await response.json();

    assert.equal(response.status, 200);
    assert.equal(result.success, true);
    assert.equal(
      result.message,
      "Your message has been sent successfully.",
    );
    assert.equal(result.data.received, true);
    assert.equal(result.data.emailId, "test-email-id");

    assert.deepEqual(receivedContact, {
      name: "Hizb Ullah",
      email: "hizb@example.com",
      subject: "Project Inquiry",
      message: "I would like to discuss a software project.",
    });
  });

  it("should not send email when the honeypot field is filled", async () => {
    receivedContact = null;

    const response = await fetch(`${baseUrl}/api/v1/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: "Bot User",
        email: "bot@example.com",
        subject: "Automated Submission",
        message: "This is an automated spam submission test.",
        website: "https://spam.example",
      }),
    });

    const result = await response.json();

    assert.equal(response.status, 200);
    assert.equal(result.success, true);
    assert.equal(result.data.received, true);
    assert.equal(receivedContact, null);
  });
  it("should handle email service failures", async () => {
    const failingApp = createApp({
      emailService: async () => {
        throw new Error("Simulated email failure.");
      },
    });

    const failingServer = failingApp.listen(0, "127.0.0.1");

    await new Promise((resolve, reject) => {
      failingServer.once("listening", resolve);
      failingServer.once("error", reject);
    });

    const address = failingServer.address();

    try {
      const response = await fetch(
        `http://127.0.0.1:${address.port}/api/v1/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: "Hizb Ullah",
            email: "hizb@example.com",
            subject: "Project Inquiry",
            message: "I would like to discuss a software project.",
          }),
        },
      );

      const result = await response.json();

      assert.equal(response.status, 500);
      assert.equal(result.success, false);
      assert.equal(
        result.message,
        "An unexpected server error occurred.",
      );
    } finally {
      await new Promise((resolve, reject) => {
        failingServer.close((error) => {
          if (error) reject(error);
          else resolve();
        });
      });
    }
  });

  it("should reject an invalid contact email", async () => {
    const response = await fetch(`${baseUrl}/api/v1/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: "Hizb Ullah",
        email: "invalid-email",
        subject: "Project Inquiry",
        message: "I would like to discuss a software project.",
      }),
    });

    const result = await response.json();

    assert.equal(response.status, 400);
    assert.equal(result.success, false);
    assert.equal(result.message, "Request validation failed.");
    assert.ok(result.errors.some((error) => error.field === "email"));
  });

  it("should reject contact requests with missing required fields", async () => {
    const response = await fetch(`${baseUrl}/api/v1/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: "Hizb Ullah",
        email: "hizb@example.com",
      }),
    });

    const result = await response.json();

    assert.equal(response.status, 400);
    assert.equal(result.success, false);
    assert.equal(result.message, "Request validation failed.");
    assert.ok(result.errors.some((error) => error.field === "subject"));
    assert.ok(result.errors.some((error) => error.field === "message"));
  });

  it("should trim whitespace from contact fields", async () => {
    const response = await fetch(`${baseUrl}/api/v1/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: "  Hizb Ullah  ",
        email: "  hizb@example.com  ",
        subject: "  Project Inquiry  ",
        message: "  I would like to discuss a software project.  ",
      }),
    });

    const result = await response.json();

    assert.equal(response.status, 200);
    assert.equal(result.success, true);
    assert.equal(receivedContact.name, "Hizb Ullah");
    assert.equal(receivedContact.email, "hizb@example.com");
  });
  it("should limit contact submissions to 10 requests per 15 minutes", async () => {
    const rateLimitedApp = createApp({
      emailService: async () => ({ id: "rate-limit-test-id" }),
    });

    const rateLimitedServer = rateLimitedApp.listen(0, "127.0.0.1");

    await new Promise((resolve, reject) => {
      rateLimitedServer.once("listening", resolve);
      rateLimitedServer.once("error", reject);
    });

    const address = rateLimitedServer.address();
    const rateLimitedUrl = `http://127.0.0.1:${address.port}/api/v1/contact`;

    try {
      const responses = await Promise.all(
        Array.from({ length: 11 }, () =>
          fetch(rateLimitedUrl, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              name: "Test User",
              email: "test@example.com",
              subject: "Rate Limit Test",
              message: "Testing contact endpoint rate limiting.",
            }),
          }),
        ),
      );

      const statuses = responses.map((response) => response.status);

      assert.equal(statuses.filter((status) => status === 200).length, 10);
      assert.equal(statuses.filter((status) => status === 429).length, 1);
    } finally {
      await new Promise((resolve, reject) => {
        rateLimitedServer.close((error) => {
          if (error) reject(error);
          else resolve();
        });
      });
    }
  });

});
