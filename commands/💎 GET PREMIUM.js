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

var qr = Bot.getProperty("QR");
var pr = Bot.getProperty("PR");

Api.sendPhoto({
  photo: qr, 
  caption: pr,
  parse_mode: "HTML", // Optional: Adds support for bold/italic text
  reply_markup: {
    inline_keyboard: [
      // Row 1: The original button
      [
        { 
          text: "GET PRIVATE CHANNEL LINK ✅", 
          callback_data: "/onScreenshot" 
        }
      ],
      // Row 2: THE NEW PROOFS BUTTON
      [
        {
          text: "PROOFS 🧾", 
          // 👇 IMPORTANT: Replace the link inside the quotes below
          url: "https://t.me/botproofss" 
        }
      ],
      // Row 3: The cancel button
      [
        { 
          text: "CANCEL ❌", 
          callback_data: "/start" 
        }
      ]
    ]
  }
});

