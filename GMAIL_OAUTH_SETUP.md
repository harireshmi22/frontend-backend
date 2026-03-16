# 📧 Gmail OAuth2 Setup Guide (2024+)

## **Why OAuth2?**
Google discontinued App Passwords for new accounts. OAuth2 is the new secure method.

## **Option 1: Use a Different Email Service (Recommended)**

### **SendGrid** - Easiest Setup
```bash
npm install @sendgrid/mail
```

```env
SENDGRID_API_KEY=your-api-key
FROM_EMAIL=your-email@yourdomain.com
```

### **Brevo (Sendinblue)** - Free Tier Available
```bash
npm install sib-api-v3-sdk
```

```env
BREVO_API_KEY=your-api-key
BREVO_EMAIL=your-email@yourdomain.com
```

### **Mailgun** - Developer Friendly
```bash
npm install mailgun-js
```

```env
MAILGUN_API_KEY=your-api-key
MAILGUN_DOMAIN=your-domain.com
```

## **Option 2: Gmail OAuth2 (Advanced)**

### **Step 1: Google Cloud Setup**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create new project or select existing
3. Enable Gmail API:
   - Go to "APIs & Services" → "Library"
   - Search "Gmail API" and enable
4. Create OAuth2 credentials:
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth client ID"
   - Select "Web application"
   - Add authorized redirect URIs:
     - `http://localhost:3000/api/auth/google/callback`
     - `https://yourdomain.com/api/auth/google/callback`

### **Step 2: Install OAuth2 Packages**
```bash
npm install googleapis
```

### **Step 3: OAuth2 Email Service**
Create `/src/lib/gmail-oauth.js`:
```javascript
import { google } from 'googleapis';

const oauth2Client = new google.auth.OAuth2Client({
  clientId: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  redirectUri: process.env.GOOGLE_REDIRECT_URI,
});

// Get access token (you'll need to implement OAuth flow)
const getAccessToken = async () => {
  // This requires user to authenticate once
  // Store refresh token securely
  const { tokens } = await oauth2Client.getToken(code);
  oauth2Client.setCredentials(tokens);
  return tokens;
};

// Send email with OAuth2
export const sendEmailOAuth = async (to, subject, html) => {
  try {
    const gmail = google.gmail({ version: 'v1', auth: oauth2Client });
    
    const message = [
      `From: ${process.env.FROM_EMAIL}`,
      `To: ${to}`,
      `Subject: ${subject}`,
      'MIME-Version: 1.0',
      'Content-Type: text/html; charset=utf-8',
      '',
      html,
      ''
    ].join('\n');

    const encodedMessage = Buffer.from(message)
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');

    await gmail.users.messages.send({
      userId: 'me',
      requestBody: {
        raw: encodedMessage,
      },
    });

    console.log('✅ Email sent via Gmail OAuth2');
    return true;
  } catch (error) {
    console.error('❌ Gmail OAuth2 error:', error);
    return false;
  }
};
```

## **Option 3: Quick Alternative - Use Your Own Email**

### **Configure with SMTP**
Update `/src/lib/email.js`:
```javascript
import nodemailer from 'nodemailer';

const createTransporter = () => {
  return nodemailer.createTransporter({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS, // Use regular password if 2FA disabled
    },
  });
};
```

## **🚀 Recommended Solution: SendGrid**

### **Why SendGrid?**
- ✅ Modern API (no OAuth complexity)
- ✅ High deliverability
- ✅ Free tier available (100 emails/day)
- ✅ Easy setup
- ✅ Production ready

### **Quick Setup**:
```bash
npm install @sendgrid/mail
```

```env
# Add to .env.local
SENDGRID_API_KEY=SG.your-api-key-here
FROM_EMAIL=noreply@yourdomain.com
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### **Update Email Service**:
```javascript
// Replace /src/lib/email.js content
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export const sendPasswordResetEmail = async (email, resetLink) => {
  const msg = {
    to: email,
    from: process.env.FROM_EMAIL,
    subject: 'Password Reset Request',
    html: `...your email template...`,
  };

  try {
    await sgMail.send(msg);
    console.log(`✅ Password reset email sent to: ${email}`);
    return true;
  } catch (error) {
    console.error('❌ SendGrid error:', error);
    return false;
  }
};
```

## **📋 Decision Matrix**

| Service | Setup Complexity | Cost | Reliability | Recommendation |
|----------|------------------|-------|--------------|----------------|
| Gmail OAuth2 | High | Free | Medium | ❌ Complex |
| SendGrid | Low | Free tier | High | ✅ Recommended |
| Brevo | Low | Free tier | High | ✅ Good |
| Mailgun | Low | Pay-as-you-go | High | ✅ Good |

## **🎯 My Recommendation**

**Use SendGrid** - It's the fastest path to working emails:
1. Sign up for free SendGrid account
2. Get API key
3. Install `@sendgrid/mail`
4. Update email service
5. You're done! No OAuth complexity!

**🎉 This avoids all Gmail OAuth2 complexity while being production-ready!**
