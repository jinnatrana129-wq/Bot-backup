/*CMD
  command: get_premium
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

/* Command: get_premium */

// 1. Get Settings
var price = Bot.getProperty("price");
var upi = Bot.getProperty("upi_id");
var proof_channel = Bot.getProperty("proof_link");

// 2. SAFETY DEFAULTS (Prevents crash if you forgot to set them)
if (!price) { price = "199"; } 
if (!upi) { upi = "yourupi@okaxis"; }
if (!proof_channel) { proof_channel = "https://t.me/"; }

// 3. THE FIX: REMOVE HIDDEN SPACES
// This is why your QR was invalid. We force-clean the text.
price = String(price).trim();
upi = String(upi).trim();

// 4. Generate the Valid UPI Link
// Format: upi://pay?pa=ID&pn=NAME&am=AMOUNT&cu=INR
var raw_code = "upi://pay?pa=" + upi + "&pn=PremiumMerchant&am=" + price + "&cu=INR";

// 5. Convert to QR Image
var qr_url = "https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=" + encodeURIComponent(raw_code);

// 6. Define Buttons (Using the new Verify System)
var buttons = [
  [ { text: "GET PRIVATE CHANNEL LINK ✅", callback_data: "/onScreenshot" } ],
  [ { text: "PROOFS 🧾", url: proof_channel } ],
  [ { text: "CANCEL ❌", callback_data: "/cancel_pay" } ]
];

// 7. Send the QR Code
Api.sendPhoto({
  photo: qr_url,
  caption: "💎 <b>FLASH SALE: VIP ACCESS</b> ⚡\n" +
           "🍑 <b>ONE-TIME PAYMENT:</b> ₹" + price + " ONLY!\n" +
           "🔓 <b>NO MONTHLY FEES - LIFETIME VALIDITY</b>\n\n" +
           "AFTER PAYMENT CLICK BELOW BUTTON 🥵👇",
  parse_mode: "HTML",
  reply_markup: { inline_keyboard: buttons }
});

