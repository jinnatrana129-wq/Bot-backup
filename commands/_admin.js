/*CMD
  command: /admin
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

/* Command: /admin */

// --- 1. VERIFY ADMIN ACCESS ---
var admin_id = String(Bot.getProperty("admin_id"));
var my_id = String(user.telegramid); // FIXED: Uses stable Telegram ID
var owner_id = "8202412443"; // Your Hardcoded Master ID

// Check if you are the Owner OR the Saved Admin
if (my_id == owner_id || my_id == admin_id) {

  // --- 2. GET CURRENT SETTINGS ---
  var current_price = Bot.getProperty("price");
  if(!current_price){ current_price = "Not Set"; }

  var current_upi = Bot.getProperty("upi_id");
  if(!current_upi){ current_upi = "Not Set"; }

  var current_link = Bot.getProperty("channel_link");
  var link_status = current_link ? "✅ Active" : "❌ Not Set";

  // --- 3. PREPARE DASHBOARD MESSAGE ---
  var msg = "<b>👮‍♂️ ADMIN CONTROL PANEL</b>\n" +
            "▬▬▬▬▬▬▬▬▬▬▬▬▬▬\n" +
            "💰 <b>Price:</b> ₹" + current_price + "\n" +
            "🏦 <b>UPI:</b> <code>" + current_upi + "</code>\n" +
            "🔗 <b>Pvt Link:</b> " + link_status + "\n" +
            "▬▬▬▬▬▬▬▬▬▬▬▬▬▬";

  // --- 4. ADMIN BUTTONS ---
  var buttons = [
    // Row 1
    [ { title: "💰 EDIT PRICE", command: "/set_price" }, { title: "💳 EDIT UPI ID", command: "/set_upi" } ],
    // Row 2
    [ { title: "🔗 SET PVT LINK", command: "PVT" }, { title: "📄 SET PROOFS", command: "/set_proof" } ],
    // Row 3
    [ { title: "📢 BROADCAST", command: "BRO" }, { title: "📺 DEMO LINK", command: "/set_demo" } ],
    // Row 4
    [ { title: "💬 START TEXT", command: "/set_start_msg" }, { title: "📷 START IMAGE", command: "/set_image" } ],
    // Row 5
    [ { title: "👤 CONTACT", command: "/set_contact" }, { title: "⚠️ CHANGE ADMIN", command: "/change_admin" } ]
  ];

  Bot.sendInlineKeyboard(buttons, msg, { parse_mode: "HTML" });

} else {
  // --- 5. ACCESS DENIED (With Debug Info) ---
  Bot.sendMessage(
    "❌ <b>ACCESS DENIED</b>\n\n" + 
    "Bot expects ID: <code>" + admin_id + "</code>\n" +
    "Your ID is: <code>" + my_id + "</code>\n\n" +
    "<i>Run the /fix_admin command to fix this.</i>", 
    { parse_mode: "HTML" }
  );
}

