require("dotenv").config();
const nodemailer = require("nodemailer");
const { google } = require("googleapis");

// Load OAuth
const credentials = require("./oauth.json");
const token = require("./token.json");

const { client_secret, client_id, redirect_uris } = credentials.installed;

const auth = new google.auth.OAuth2(
  client_id,
  client_secret,
  redirect_uris[0]
);

auth.setCredentials(token);

// 🔹 Get emails from Google Sheets
async function getEmails() {
  const sheets = google.sheets({ version: "v4", auth });

  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: "PASTE_YOUR_SHEET_ID_HERE",
    range: "Sheet1!A2:B",
  });

  return res.data.values.map(row => ({
    name: row[0],
    email: row[1],
  }));
}

// 🔹 Send emails
async function sendEmails() {
  const users = await getEmails();

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  for (let user of users) {
    try {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: user.email,
        subject: "🚗 Special Offer",
        html: `<h2>Hello ${user.name}</h2><p>20% discount!</p>`
      });

      console.log("✅ Sent:", user.email);
    } catch (err) {
      console.error("❌ Failed:", user.email);
    }
  }
}

sendEmails();