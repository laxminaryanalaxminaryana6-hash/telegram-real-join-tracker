
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "POST only" });
  }

  if (
    req.headers["x-setup-secret"] !== process.env.SETUP_SECRET
  ) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const token = process.env.BOT_TOKEN;
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;

  if (!token || !secret) {
    return res.status(500).json({ error: "Missing environment variables" });
  }

  const webhookUrl =
    "https://telegram-real-join-tracker.vercel.app/api/telegram";

  const response = await fetch(
    `https://api.telegram.org/bot${token}/setWebhook`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: webhookUrl,
        secret_token: secret,
        allowed_updates: ["chat_member"]
      })
    }
  );

  const result = await response.json();

  return res.status(response.ok ? 200 : 500).json(result);
}

