/*CMD
  command: /start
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

/* Command: /start */

// --- 1. GET VARIABLES (Matching Image 8981) ---
// This ensures connections work whether your admin saves as "PD" or "demo_link"
var start_image = Bot.getProperty("start_image") || Bot.getProperty("SP");
var contact_link = Bot.getProperty("contact_link") || Bot.getProperty("HP");
var demo_link = Bot.getProperty("demo_link") || Bot.getProperty("PD");
var start_text = Bot.getProperty("start_text") || Bot.getProperty("P");
var admin_id = Bot.getProperty("admin_id"); 

// Auto-fix for Admin ID if missing
if (!admin_id) {
  Bot.setProperty("admin_id", "8202412443", "string");
  admin_id = "8202412443";
}

// Cleanup previous message
if(request.data){
  Api.deleteMessage({ chat_id: request.message.chat.id, message_id: request.message.message_id });
}

// --- 2. NEW USER & COUNTING (Matching Image 8972) ---
var isUserDone = User.getProperty("UserDone");

if (!isUserDone) {
  User.setProperty("UserDone", "true", "string");

  // A. Count Member (Using ResourcesLib)
  var stat = Libs.ResourcesLib.anotherChatRes("stat", "global");
  stat.add(1);

  // B. Save to Broadcast List
  var userList = Bot.getProperty("userList");
  if (!userList) { userList = []; }
  if(userList.indexOf(user.telegramid) === -1){
      userList.push(user.telegramid);
      Bot.setProperty("userList", userList, "json");
  }

  // C. Notify Admin
  if(admin_id){
      var username = user.username ? "[@" + user.username + "]" : "[No Username]";
      Api.sendMessage({
        chat_id: admin_id,
        text: "➕ <b>New User Notification</b>\n\n" +
              "👤 <b>Name:</b> " + user.first_name + "\n" +
              "🆔 <b>ID:</b> <code>" + user.telegramid + "</code>\n" +
              "🏷 <b>User:</b> " + username + "\n" +
              "📊 <b>Total Users:</b> " + stat.value(),
        parse_mode: "html"
      });
  }
}

// --- 3. BUTTONS (Matching Image 8982) ---
var buttons = [
  // Row 1
  [ { text: "💎 GET PREMIUM 🥵", callback_data: "get_premium" } ],
  // Row 2
  [ { text: "PREMIUM DEMO 🥵", url: demo_link || "https://t.me/" } ],
  // Row 3
  [ { text: "CONTACT ADMIN 🥵", url: contact_link || "https://t.me/" } ]
];

// --- 4. SEND MESSAGE ---
Api.sendPhoto({
  photo: start_image || "https://i.imgur.com/6jQ9pLg.jpg", 
  caption: start_text || "Welcome!",
  parse_mode: "html",
  reply_markup: { inline_keyboard: buttons }
});

// --- 5. REFERRAL TRACKING (Matching Image 8972) ---
RefLib.track({
  onTouchOwnLink: function() {
    Bot.sendMessage("❌ Stop Clicking Your Own Link");
  },
  onAtractedByUser: function(refUser) {
    Api.sendMessage({
      chat_id: refUser.telegramid,
      text: "<b>👨🏻 You Got a New Referral</b>",
      parse_mode: "html"
    });
  },
  linkPrefix: 'Bot'
});

