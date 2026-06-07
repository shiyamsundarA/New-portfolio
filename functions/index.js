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
      const response = await resend.emails.send({
  from: "Portfolio <onboarding@resend.dev>", // or your verified domain
  to: "aarumugam43517@gmail.com",
  subject: `New Message from ${messageData.name}`,
  html: `
    <h2>New Contact Message</h2>
    <p><strong>Name:</strong> ${messageData.name}</p>
    <p><strong>Email:</strong> ${messageData.email}</p>
    <p><strong>Message:</strong> ${messageData.message}</p>
  `
});
      


      console.log("Email sent successfully:", response);
      return { success: true, messageId: context.params.messageId };

    } catch (error) {
      console.error("Error sending email:", error);
      throw error;
    }
  });
