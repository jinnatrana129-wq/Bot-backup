/*CMD
  command: /reset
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

User.setProperty("UserDone", null);
Bot.sendMessage("✅ You are now a New User. Run /start again.");

