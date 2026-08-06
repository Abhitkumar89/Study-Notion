const nodemailer = require("nodemailer");

const mailSender = async (email, title, body) => {
  const { MAIL_HOST, MAIL_USER, MAIL_PASS } = process.env;

  if (!MAIL_HOST || !MAIL_USER || !MAIL_PASS) {
    throw new Error(
      "Missing email config. Set MAIL_HOST, MAIL_USER, and MAIL_PASS on Render."
    );
  }

  try {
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

    console.log("Email sent successfully:", info.messageId);
    return info;
  } catch (error) {
    console.error("Mail sender error:", error.message);
    throw error;
  }
};

module.exports = mailSender;
