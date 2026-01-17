/*CMD
  command: /save_contact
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

Bot.setProperty("contact_user", message, "string");
Bot.sendMessage("✅ Contact updated to: @" + message);

