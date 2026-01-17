/*CMD
  command: /send_broadcast
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Bot.sendMessageToAll("📣 <b>ADMIN UPDATE:</b>\n\n" + message, { parse_mode: "HTML" });
Bot.sendMessage("✅ Message sent to all users.");

