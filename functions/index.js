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
      // Send email notification
      const response = await resend.emails.send({
        from: "noreply@yourdomain.com", // Change this to your verified domain
        to: "your-email@example.com", // Your email address
        subject: `New Message from ${messageData.name}`,
        html: `
          <h2>New Contact Message</h2>
          <p><strong>From:</strong> ${messageData.name}</p>
          <p><strong>Email:</strong> ${messageData.email}</p>
          <p><strong>Message:</strong></p>
          <p>${messageData.message.replace(/\n/g, "<br>")}</p>
          <p><small>Received at: ${messageData.createdAt.toDate().toLocaleString()}</small></p>
        `
      });

      console.log("Email sent successfully:", response);
      return { success: true, messageId: context.params.messageId };

    } catch (error) {
      console.error("Error sending email:", error);
      throw error;
    }
  });
