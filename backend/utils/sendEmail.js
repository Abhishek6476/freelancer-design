const nodemailer = require("nodemailer");

const sendEmail = async (name, email, message) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`, // ✅ better
      to: process.env.EMAIL_USER,
      subject: `New Message from ${name}`,
      replyTo: email, // ✅ IMPORTANT (reply directly user ko jaega)
      html: `
        <h2>New Contact Form Message</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b> ${message}</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    return true;

  } catch (error) {
    console.log("Email Error:", error);
    return false;
  }
};

module.exports = sendEmail;