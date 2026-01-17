/*CMD
  command: /cancel_pay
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

/* Command: /cancel_pay */
Bot.sendMessage("❌ Payment process cancelled.");
Bot.runCommand("/start"); // Go back to main menu

