
import Contact from "../models/Contact.js";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validate input
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and message are required",
      });
    }

    // Save message to MongoDB
    const newMsg = new Contact({
      name,
      email,
      message,
    });

    await newMsg.save();

    console.log("✅ Message saved to MongoDB");

    // Send email using Resend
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

    // Handle Resend error
    if (error) {
      console.error("❌ Resend error:", error);

      return res.status(500).json({
        success: false,
        message: "Message saved, but email could not be sent",
      });
    }

    console.log("✅ Email sent successfully:", data);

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
