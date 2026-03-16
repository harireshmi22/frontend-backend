# 📧 Nodemailer Complete Setup Guide

## **Step 1: Gmail App Password Setup**

### **Enable 2-Factor Authentication**
1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Click on "Security" tab
3. Enable "2-Step Verification"

### **Generate App Password**
1. Go to [App Passwords](https://myaccount.google.com/apppasswords)
2. Select "Mail" for app
3. Select "Other (Custom name)" for device
4. Enter "Next.js App" as name
5. Click "Generate"
6. **Copy the 16-character password** (save it securely!)

## **Step 2: Environment Variables**

Add to your `.env.local` file:

```env
# Email Configuration
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=xxxx-xxxx-xxxx-xxxx  # 16-character app password

# App Configuration  
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## **Step 3: Test Configuration**

### **Test Email Service**
```javascript
// Create test file: test-email.js
const nodemailer = require('nodemailer');
require('dotenv').config({ path: '.env.local' });

async function testEmail() {
  const transporter = nodemailer.createTransporter({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Send to yourself for testing
      subject: 'Test Email',
      text: 'This is a test email from Nodemailer!',
    });
    console.log('✅ Test email sent successfully');
  } catch (error) {
    console.error('❌ Email test failed:', error);
  }
}

testEmail();
```

### **Run Test**
```bash
node test-email.js
```

## **Step 4: Common Issues & Solutions**

### **Issue 1: "Invalid login" Error**
**Solution**: Use App Password, not regular password
- Don't use your Gmail password
- Use the 16-character app password

### **Issue 2: "Less secure app access"**
**Solution**: Enable less secure apps OR use App Password
- Better: Use App Password (recommended)
- Alternative: Enable [Less Secure Apps](https://myaccount.google.com/lesssecureapps)

### **Issue 3: Gmail Blocking**
**Solution**: Check Gmail settings
- Go to Gmail → Settings → Forwarding and POP/IMAP
- Make sure IMAP is enabled
- Check for suspicious activity warnings

### **Issue 4: Port/Connection Issues**
**Solution**: Try different configuration
```javascript
// Alternative configuration
const transporter = nodemailer.createTransporter({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
```

## **Step 5: Production Email Services**

### **SendGrid (Recommended for Production)**
```bash
npm install @sendgrid/mail
```

```javascript
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const msg = {
  to: 'user@example.com',
  from: 'your-app@yourdomain.com',
  subject: 'Password Reset',
  html: '<p>Your reset link...</p>',
};

await sgMail.send(msg);
```

### **AWS SES (Enterprise)**
```bash
npm install @aws-sdk/client-ses
```

### **Mailgun (Developer Friendly)**
```bash
npm install mailgun-js
```

## **Step 6: Security Best Practices**

### **Environment Variables**
```env
# ✅ Good: Separate email config
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=app-password-here

# ❌ Bad: Hardcoded credentials
const user = "your-email@gmail.com";
const pass = "your-password";
```

### **Rate Limiting**
```javascript
// Add rate limiting to prevent spam
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
});
```

### **Email Validation**
```javascript
// Validate email before sending
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}
```

## **Step 7: Current Implementation Status**

Your current setup includes:
- ✅ Nodemailer installed
- ✅ Email service configured
- ✅ Password reset emails
- ✅ Welcome emails
- ✅ HTML email templates
- ✅ Error handling

## **Step 8: Testing Your Setup**

1. **Test Forgot Password**:
   ```bash
   curl -X POST http://localhost:3000/api/auth/forgot-password \
     -H "Content-Type: application/json" \
     -d '{"email":"your-email@gmail.com"}'
   ```

2. **Check Your Gmail** for the reset email

3. **Test Registration**:
   - Go to `http://localhost:3000/auth/register`
   - Create new account
   - Check Gmail for welcome email

## **🎯 Quick Checklist**

- [ ] Gmail 2FA enabled
- [ ] App password generated
- [ ] `.env.local` updated with EMAIL_USER and EMAIL_PASS
- [ ] Test email sent successfully
- [ ] Forgot password flow tested
- [ ] Registration flow tested

**🎉 Once all checked, your email system is fully functional!**
