/*CMD
  command: /set_upi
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

Bot.sendMessage("<b>💳 CHANGE UPI ID</b>\n\nSend the new UPI ID now.", { parse_mode: "HTML" });
Bot.run({ command: "/save_upi_logic" });

