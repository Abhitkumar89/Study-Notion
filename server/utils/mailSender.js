const nodemailer = require("nodemailer");

const sendWithResend = async (email, title, body) => {
  const { RESEND_API_KEY, MAIL_FROM, MAIL_USER } = process.env;

  if (!RESEND_API_KEY) {
    throw new Error("Missing RESEND_API_KEY for production email.");
  }

  const from =
    MAIL_FROM ||
    (MAIL_USER ? `StudyNotion <${MAIL_USER}>` : "StudyNotion <onboarding@resend.dev>");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [email],
      subject: title,
      html: body,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.message || "Resend API request failed");
  }

  console.log("Email sent successfully via Resend:", data.id);
  return { messageId: data.id };
};

const sendWithGmail = async (email, title, body) => {
  const { MAIL_HOST, MAIL_USER, MAIL_PASS } = process.env;

  if (!MAIL_HOST || !MAIL_USER || !MAIL_PASS) {
    throw new Error(
      "Missing email config. Set MAIL_HOST, MAIL_USER, and MAIL_PASS for local SMTP."
    );
  }

  const transporter = nodemailer.createTransport({
    host: MAIL_HOST,
    port: 587,
    secure: false,
    auth: {
      user: MAIL_USER,
      pass: MAIL_PASS.replace(/\s/g, ""),
    },
  });

  const info = await transporter.sendMail({
    from: `"StudyNotion" <${MAIL_USER}>`,
    to: email,
    subject: title,
    html: body,
  });

  console.log("Email sent successfully via Gmail:", info.messageId);
  return info;
};

const mailSender = async (email, title, body) => {
  try {
    if (process.env.RESEND_API_KEY) {
      return await sendWithResend(email, title, body);
    }

    return await sendWithGmail(email, title, body);
  } catch (error) {
    console.error("Mail sender error:", error.message);
    throw error;
  }
};

module.exports = mailSender;
