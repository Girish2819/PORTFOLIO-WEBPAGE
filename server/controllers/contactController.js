import Contact from "../models/Contact.js";
import nodemailer from "nodemailer";

export const sendMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const newMsg = new Contact({ name, email, message });
    await newMsg.save();

       console.log(" Message saved to MongoDB");

    // Optional: send email to you
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 10000,
    });

    console.log("🔍 Checking Gmail SMTP...");

await transporter.verify();

console.log("✅ Gmail SMTP connection successful");

    console.log(" Sending email...");

    const info = await transporter.sendMail(mailOptions);

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `New Portfolio Message from ${name}`,
      text: `
              You received a new message from your portfolio.

              Name: ${name}
              Email: ${email}

              Message:
      ${message}
        `,
    };

     const info = await transporter.sendMail(mailOptions);
     console.log(" Email sent:", info.messageId);

    res.status(201).json({ success: true, message: "Message sent successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
