const functions = require("firebase-functions");
const nodemailer = require("nodemailer");

// ✅ Use your Gmail credentials (enable “Less Secure App” or App Password)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "YOUR_GMAIL@gmail.com",      // Replace with your Gmail
    pass: "YOUR_APP_PASSWORD"          // Replace with Gmail App Password
  },
});

exports.sendMotivationMail = functions.https.onCall(async (data, context) => {
  const { email } = data;

  const quotes = [
    "🌞 You are enough, just as you are.",
    "🌸 Breathe. You’re doing better than you think.",
    "💫 Keep shining; the world needs your light.",
    "🌿 Every day is a fresh start. Believe in you.",
    "💖 Self-love is the best kind of love."
  ];

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  const mailOptions = {
    from: "MoodLens 💌 <YOUR_GMAIL@gmail.com>",
    to: email,
    subject: "Your Daily Dose of Positivity ✨",
    text: randomQuote,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Motivational mail sent to:", email);
    return { success: true };
  } catch (error) {
    console.error("Error sending mail:", error);
    throw new functions.https.HttpsError("internal", "Mail sending failed");
  }
});
