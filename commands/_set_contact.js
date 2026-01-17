/*CMD
  command: /set_contact
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Bot.sendMessage("<b>👤 SET CONTACT USERNAME</b>\n\nSend your Telegram Username (without @):", { parse_mode: "HTML" });
Bot.run({ command: "/save_contact" });

