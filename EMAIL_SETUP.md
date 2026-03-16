# 📧 Email Setup Guide

## **Step 1: Install Nodemailer**
```bash
npm install nodemailer
```

## **Step 2: Gmail Configuration**

### **Option A: Use App Password (Recommended)**
1. Enable 2-factor authentication on your Gmail account
2. Go to Google Account settings → Security → App passwords
3. Generate a new app password
4. Add to your `.env.local` file:

```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-digit-app-password
```

### **Option B: Use OAuth2 (More Secure)**
- More complex setup but more secure for production
- See: https://nodemailer.com/smtp/oauth2/

## **Step 3: Environment Variables**

Create/update `.env.local` file:
```env
# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname

# Email Configuration
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## **Step 4: Test Email Sending**

```bash
# Test forgot password
curl -X POST http://localhost:3000/api/auth/forgot-password \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'
```

## **🔧 Alternative Email Services**

### **SendGrid** (Production Recommended)
```bash
npm install @sendgrid/mail
```

### **AWS SES** (Enterprise)
```bash
npm install @aws-sdk/client-ses
```

### **Mailgun** (Developer Friendly)
```bash
npm install mailgun-js
```

## **🚨 Important Notes**

1. **Never commit `.env.local` to git**
2. **Use App Passwords for Gmail**, not regular passwords
3. **For production**, use transactional email services (SendGrid, AWS SES)
4. **Test thoroughly** before deploying to production

## **📱 Email Templates**

The system includes:
- ✅ Password reset emails with HTML templates
- ✅ Welcome emails for new users
- ✅ Professional styling and responsive design
- ✅ Security best practices (token expiry, generic messages)

## **🔄 Current Flow**

1. User requests password reset
2. System generates secure token
3. Email is sent with reset link
4. User clicks link → enters new password
5. Password is updated → user can login

**🎉 Complete email system is now ready!**
