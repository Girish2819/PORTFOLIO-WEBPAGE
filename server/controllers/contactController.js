import Contact from "../models/Contact.js";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // 1. Validate
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and message are required",
      });
    }

    console.log("1️⃣ Contact request received");

    // 2. Save to MongoDB
    const newMsg = new Contact({
      name,
      email,
      message,
    });

    await newMsg.save();

    console.log("2️⃣ Message saved to MongoDB");

    // 3. Check Resend API key
    console.log(
      "3️⃣ Resend API key exists:",
      !!process.env.RESEND_API_KEY
    );

    // 4. Send email
    console.log("4️⃣ Sending email through Resend...");

    const { data, error } = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: [process.env.EMAIL_USER],
      replyTo: email,
      subject: `New Portfolio Message from ${name}`,
      text: `
You received a new message from your portfolio.

Name: ${name}
Email: ${email}

Message:
${message}
      `,
    });

    // 5. Resend error
    if (error) {
      console.error("5️⃣ Resend error:", error);

      return res.status(500).json({
        success: false,
        message: "Message saved, but email could not be sent",
        error: error.message || error,
      });
    }

    console.log("6️⃣ Email sent successfully:", data);

    return res.status(201).json({
      success: true,
      message: "Message sent successfully",
    });

  } catch (error) {
    console.error("❌ Contact error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};