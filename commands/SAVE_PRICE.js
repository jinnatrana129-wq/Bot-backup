/*CMD
  command: SAVE_PRICE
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

Bot.setProperty("PRICE", message, "string");
Bot.sendMessage("✅ Price Saved: ₹" + message);

