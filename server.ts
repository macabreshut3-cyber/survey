import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { google } from "googleapis";
import cookieParser from "cookie-parser";
import fs from "fs";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cookieParser());

  // Load OAuth Config
  let oAuthClientId = "";
  try {
    if (fs.existsSync("oauth-applet-config.json")) {
      const config = JSON.parse(fs.readFileSync("oauth-applet-config.json", "utf-8"));
      oAuthClientId = config.web?.client_id || config.client_id || "";
    } else if (fs.existsSync("firebase-applet-config.json")) {
      const config = JSON.parse(fs.readFileSync("firebase-applet-config.json", "utf-8"));
      oAuthClientId = config.oAuthClientId || "";
    }
  } catch (e) {
    console.error("Failed to load OAuth config", e);
  }

  const clientSecret = process.env.OAUTH_CLIENT_SECRET || "";
  const redirectUri = `${process.env.APP_URL || `http://localhost:${PORT}`}/api/auth/google/callback`;

  const oauth2Client = new google.auth.OAuth2(oAuthClientId, clientSecret, redirectUri);

  // API Routes
  app.get("/api/auth/google", (req, res) => {
    const url = oauth2Client.generateAuthUrl({
      access_type: "offline",
      scope: ["https://www.googleapis.com/auth/gmail.send"],
      prompt: "consent",
    });
    res.redirect(url);
  });

  app.get("/api/auth/google/callback", async (req, res) => {
    const code = req.query.code as string;
    if (!code) {
      return res.status(400).send("No code provided");
    }
    try {
      const { tokens } = await oauth2Client.getToken(code);
      // Store tokens in cookie for simplicity
      res.cookie("google_tokens", JSON.stringify(tokens), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      });
      res.redirect("/");
    } catch (e) {
      console.error("Failed to exchange token", e);
      res.status(500).send("Authentication failed");
    }
  });

  app.get("/api/auth/status", (req, res) => {
    const tokens = req.cookies.google_tokens;
    res.json({ authenticated: !!tokens });
  });

  app.post("/api/send-email", async (req, res) => {
    const tokensStr = req.cookies.google_tokens;
    if (!tokensStr) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const tokens = JSON.parse(tokensStr);
      oauth2Client.setCredentials(tokens);

      const gmail = google.gmail({ version: "v1", auth: oauth2Client });
      const { subject, body, to, attachmentName, attachmentBase64 } = req.body;

      const utf8Subject = `=?utf-8?B?${Buffer.from(subject).toString("base64")}?=`;
      const boundary = "foo_bar_baz";

      let message = `To: ${to}\n` +
                    `Subject: ${utf8Subject}\n` +
                    `MIME-Version: 1.0\n` +
                    `Content-Type: multipart/mixed; boundary="${boundary}"\n\n` +
                    `--${boundary}\n` +
                    `Content-Type: text/plain; charset="UTF-8"\n\n` +
                    `${body}\n\n`;

      if (attachmentName && attachmentBase64) {
        message += `--${boundary}\n` +
                   `Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet; name="${attachmentName}"\n` +
                   `Content-Disposition: attachment; filename="${attachmentName}"\n` +
                   `Content-Transfer-Encoding: base64\n\n` +
                   `${attachmentBase64}\n\n`;
      }

      message += `--${boundary}--`;
      
      const encodedMessage = Buffer.from(message)
        .toString("base64")
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");

      await gmail.users.messages.send({
        userId: "me",
        requestBody: {
          raw: encodedMessage,
        },
      });

      res.json({ success: true });
    } catch (e: any) {
      console.error("Failed to send email", e);
      if (e.response && e.response.status === 401) {
          res.clearCookie("google_tokens");
      }
      res.status(500).json({ error: "Failed to send email" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
