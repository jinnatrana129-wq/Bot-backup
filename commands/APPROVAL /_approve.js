/*CMD
  command: /approve
  help: 
  need_reply: false
  auto_retry_time: 
  folder: APPROVAL 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var PVT = Bot.getProperty("PVT")
let user_id = params; 

if(user_id){
  Api.sendMessage({
    chat_id: user_id,
    text: "✅ Payment Verified!\n\n LINK :- "+PVT+" \n\nHere is Your Pvt channel link 🥵\n\n"
  });
  Bot.sendMessage("✅ The product was sent to . " + user_id + " ");
}
