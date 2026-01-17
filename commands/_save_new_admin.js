/*CMD
  command: /save_new_admin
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

Bot.setProperty("admin_id", message, "string");
Bot.sendMessage("✅ Admin transferred to: " + message);

