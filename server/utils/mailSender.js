const nodemailer = require("nodemailer");

const parseFromAddress = () => {
  const { MAIL_FROM, MAIL_USER } = process.env;

  if (MAIL_FROM?.includes("<")) {
    const match = MAIL_FROM.match(/^(.*?)<\s*(.+?)\s*>$/);
    if (match) {
      return { name: match[1].trim(), email: match[2].trim() };
    }
  }

  if (MAIL_FROM) {
    return { name: "StudyNotion", email: MAIL_FROM.trim() };
  }

  if (MAIL_USER) {
    return { name: "StudyNotion", email: MAIL_USER.trim() };
  }

  return null;
};

const sendWithBrevo = async (email, title, body) => {
  const { BREVO_API_KEY } = process.env;
  const from = parseFromAddress();

  if (!BREVO_API_KEY) {
    throw new Error("Missing BREVO_API_KEY for production email.");
  }

  if (!from?.email) {
    throw new Error(
      "Missing MAIL_FROM or MAIL_USER. Use your verified Brevo sender email."
    );
  }

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": BREVO_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      sender: from,
      to: [{ email }],
      subject: title,
      htmlContent: body,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.message || "Brevo API request failed");
  }

  console.log("Email sent successfully via Brevo:", data.messageId);
  return { messageId: data.messageId };
};

const sendWithSendGrid = async (email, title, body) => {
  const { SENDGRID_API_KEY } = process.env;
  const from = parseFromAddress();

  if (!SENDGRID_API_KEY) {
    throw new Error("Missing SENDGRID_API_KEY for production email.");
  }

  if (!from?.email) {
    throw new Error(
      "Missing MAIL_FROM or MAIL_USER. Use your verified SendGrid sender email."
    );
  }

  const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${SENDGRID_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      personalizations: [{ to: [{ email }] }],
      from,
      subject: title,
      content: [{ type: "text/html", value: body }],
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "SendGrid API request failed");
  }

  const messageId = response.headers.get("x-message-id") || "sent";
  console.log("Email sent successfully via SendGrid:", messageId);
  return { messageId };
};

const sendWithResend = async (email, title, body) => {
  const { RESEND_API_KEY } = process.env;
  const from = parseFromAddress();

  if (!RESEND_API_KEY) {
    throw new Error("Missing RESEND_API_KEY for production email.");
  }

  const fromAddress = from
    ? `${from.name} <${from.email}>`
    : "StudyNotion <onboarding@resend.dev>";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromAddress,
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
    if (process.env.BREVO_API_KEY) {
      return await sendWithBrevo(email, title, body);
    }

    if (process.env.SENDGRID_API_KEY) {
      return await sendWithSendGrid(email, title, body);
    }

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
