import functions from "firebase-functions";
import admin from "firebase-admin";
import { Resend } from "resend";

// Initialize Firebase Admin
admin.initializeApp();

// Initialize Resend with your API key
const resend = new Resend("re_792ZbjvE_JuMxCQzcEb3LM7b1kLnTzXca");

// Cloud Function triggered on new message
export const sendEmailNotification = functions.firestore
  .document("messages/{messageId}")
  .onCreate(async (snap, context) => {
    const messageData = snap.data();

    try {
    
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const nodemailer = require("nodemailer");

admin.initializeApp();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: functions.config().gmail.email,
    pass: functions.config().gmail.password,
  },
});

exports.sendContactEmail = functions.firestore
  .document("messages/{messageId}")
  .onCreate(async (snap, context) => {
    const data = snap.data();

    const mailOptions = {
      from: functions.config().gmail.email,
      to: functions.config().gmail.email,
      subject: "New Portfolio Contact Message",
      html: `
        <h2>New Contact Form Submission</h2>

        <p><strong>Name:</strong> ${data.name}</p>

        <p><strong>Email:</strong> ${data.email}</p>

        <p><strong>Message:</strong></p>

        <p>${data.message}</p>

        <hr />

        <p>Sent from Portfolio Website</p>
      `,
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log("Email sent successfully");
    } catch (error) {
      console.error("Email error:", error);
    }

    return null;
  });




      console.log("Email sent successfully:", response);
      return { success: true, messageId: context.params.messageId };

    } catch (error) {
      console.error("Error sending email:", error);
      throw error;
    }
  });
