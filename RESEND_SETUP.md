# Setup Email Notifications with Resend

## Prerequisites
- Firebase project created
- Resend account with API key (you already have: `re_792ZbjvE_JuMxCQzcEb3LM7b1kLnTzXca`)
- Node.js installed
- Firebase CLI installed

## Setup Steps

### 1. Install Firebase CLI
```bash
npm install -g firebase-tools
```

### 2. Initialize Firebase Functions
```bash
cd functions
npm install
```

### 3. Update Configuration Files

**In `.env.local`, replace:**
- `your-email@example.com` → Your actual email where you want notifications
- `noreply@yourdomain.com` → Your verified Resend domain (or use `onboarding@resend.dev` for testing)

**In `functions/index.js`, replace:**
- Line 20: Change `"noreply@yourdomain.com"` to your verified Resend sender email
- Line 21: Change `"your-email@example.com"` to your email address

### 4. Verify Your Domain on Resend
- Go to https://resend.com/domains
- Add your domain and follow verification steps
- OR use `onboarding@resend.dev` for testing (limited emails)

### 5. Deploy the Function
```bash
firebase deploy --only functions
```

### 6. Test It
- Submit a message through your portfolio contact form
- Check your email for the notification
- Check Firebase Console → Functions → Logs for any errors

## How It Works
1. User submits contact form → Message saved to Firestore
2. Cloud Function detects new message
3. Email sent to you using Resend API
4. You get instant notifications!

## Troubleshooting

**Email not received?**
- Check Firebase Functions logs: `firebase functions:log`
- Verify Resend API key is correct
- Check spam folder
- Ensure domain is verified on Resend

**Function deploy fails?**
- Run `npm install` in functions folder
- Check Node.js version (needs 20+)
- Run `firebase login` again
