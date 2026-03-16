# 📧 Ethereal Email Setup Guide

## **What is Ethereal?**
Ethereal is a **free, no-setup email service** for development. It creates temporary email accounts automatically - no signup required!

## **How Ethereal Works**

1. **Automatic Account Creation** - Each email request creates a temporary email account
2. **Console Logging** - Shows email credentials and viewing link
3. **Browser Email Viewer** - Visit https://ethereal.email/messages to see all emails
4. **Perfect for Testing** - No real emails sent, no spam issues

## **Current .env.local Setup**

Your `.env.local` file should look like this:

```env
# MongoDB Configuration (keep this)
MONGODB_URI=mongodb+srv://hrreshmi46_db_user:harireshmi22@cluster0.jf1jnsz.mongodb.net/?appName=Cluster0

# App Configuration (keep this)
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Ethereal Configuration (NEW)
EMAIL_SERVICE=ethereal
```

## **Clean .env.local File**

Here's the clean version for your `.env.local`:

```env
# MongoDB Configuration
MONGODB_URI=mongodb+srv://hrreshmi46_db_user:harireshmi22@cluster0.jf1jnsz.mongodb.net/?appName=Cluster0

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Email Service Configuration
EMAIL_SERVICE=ethereal
```

## **No API Keys Needed!**

Ethereal is completely free:
- ✅ No signup required
- ✅ No API keys needed
- ✅ No credit card required
- ✅ Works immediately
- ✅ Automatic account creation

## **How to Use Ethereal**

1. **Test Forgot Password**:
   ```bash
   curl -X POST http://localhost:3000/api/auth/forgot-password \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com"}'
   ```

2. **Check Server Console** - You'll see:
   ```
   📧 Ethereal Account Created:
   📬 Email: random123@ethereal.email
   🔑 Password: randomPassword123
   🌐 View emails at: https://ethereal.email/messages
   ```

3. **View Emails** - Visit https://ethereal.email/messages

## **Email Templates Included**

✅ **Password Reset** - Beautiful HTML with reset button
✅ **Welcome Email** - Professional onboarding template  
✅ **Responsive Design** - Works on all devices
✅ **Development Notice** - Shows it's using Ethereal

## **For Production**

When you're ready to go live, change `EMAIL_SERVICE` in `.env.local`:

```env
# For Gmail
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# For SendGrid
EMAIL_SERVICE=sendgrid
SENDGRID_API_KEY=SG.your-api-key-here
FROM_EMAIL=noreply@yourdomain.com
```

## **Benefits of Ethereal**

- 🚀 **Zero Setup** - Works immediately
- 💰 **Completely Free** - No limits, no costs
- 🔍 **Easy Debugging** - See all emails in browser
- 🛡️ **No Spam** - All emails delivered to inbox
- 📱 **Mobile Friendly** - Browser email viewer

**🎉 Perfect for development!**
