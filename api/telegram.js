
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).send("Method Not Allowed");
  }

  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;

  if (
    !secret ||
    req.headers["x-telegram-bot-api-secret-token"] !== secret
  ) {
    return res.status(401).send("Unauthorized");
  }

  const update = req.body;

  if (update.chat_member) {
    const change = update.chat_member;
    const oldStatus = change.old_chat_member.status;
    const newStatus = change.new_chat_member.status;

    const joined =
      ["left", "kicked"].includes(oldStatus) &&
      ["member", "administrator", "creator"].includes(newStatus);

    if (
      String(change.chat.id) === process.env.TELEGRAM_CHAT_ID &&
      joined
    ) {
      console.log("NEW CHANNEL JOIN:", {
        user_id: change.new_chat_member.user.id,
        is_bot: change.new_chat_member.user.is_bot,
        date: change.date
      });
    }
  }

  return res.status(200).json({ ok: true });
}

