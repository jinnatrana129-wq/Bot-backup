/*CMD
  command: 💎 GET PREMIUM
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

var upi = Bot.getProperty("UPI");
var price = Bot.getProperty("PRICE");

var qr =
"https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=upi://pay?pa="
+ upi + "&am=" + price + "&cu=INR";

Api.sendPhoto({
  photo: qr,
  caption:
"💳 <b>Payment Details</b>\n\n" +
"UPI ID: <code>" + upi + "</code>\n" +
"Amount: <b>₹" + price + "</b>\n\n" +
"PAY AND SEND SCREENSHOT TO GET PREMIUM LINK 💎",
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: [
      [{ text: "✅ GET PRIVATE CHANNEL LINK", callback_data: "/onScreenshot" }],
      [{ text: "📜 PROOFS", url: "https://t.me/botproofss" }],
      [{ text: "❌ CANCEL", callback_data: "/start" }]
    ]
  }
});

