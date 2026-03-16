# 📧 Gmail SMTP Setup Guide

## **Step 1: Get Gmail App Password**

### **Enable 2-Factor Authentication**
1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Click on "Security" tab
3. Enable "2-Step Verification"

### **Generate App Password**
1. Go to [App Passwords](https://myaccount.google.com/apppasswords)
2. Select "Mail" for the app
3. Select "Other (Custom name)" for device
4. Enter "Next.js App" as the name
5. Click "Generate"
6. **Copy the 16-character password** (format: xxxx-xxxx-xxxx-xxxx)

## **Step 2: Update .env.local**

Your `.env.local` file should look like this:

```env
# MongoDB Configuration (keep this)
MONGODB_URI=mongodb+srv://hrreshmi46_db_user:harireshmi22@cluster0.jf1jnsz.mongodb.net/?appName=Cluster0

# App Configuration (keep this)
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Gmail Configuration
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=xxxx-xxxx-xxxx-xxxx  # 16-digit app password
EMAIL_SERVICE=gmail
```

## **Step 3: Alternative - Less Secure Apps**

If App Passwords don't work, enable less secure apps:

1. Go to [Less Secure Apps](https://myaccount.google.com/lesssecureapps)
2. Turn ON "Allow less secure apps"
3. Use your regular Gmail password

## **Step 4: Test Gmail Setup**

```bash
# Test forgot password with Gmail
curl -X POST http://localhost:3000/api/auth/forgot-password \
  -H "Content-Type: application/json" \
  -d '{"email":"your-email@gmail.com"}'
```

## **Common Gmail Issues & Solutions**

### **Issue 1: "Invalid login"**
**Solution**: Use App Password, not regular password

### **Issue 2: "Authentication failed"**
**Solution**: 
- Enable 2FA on Gmail account
- Generate new App Password
- Check EMAIL_USER and EMAIL_PASS in .env.local

### **Issue 3: "Connection refused"**
**Solution**:
- Check internet connection
- Try enabling less secure apps
- Make sure Gmail allows SMTP access

### **Issue 4: Emails going to spam**
**Solution**:
- Use proper SPF/DKIM records
- Send from verified domain
- Use professional email templates

## **Current Implementation Status**

✅ **Gmail SMTP Service Created** (`/src/lib/gmail-email.js`)
✅ **API Routes Updated** (forgot password & registration)
✅ **Error Handling** (detailed error messages)
✅ **Security Features** (token validation, expiry)
✅ **Professional Templates** (HTML emails with buttons)

## **Gmail vs Other Services**

| Service | Setup Complexity | Cost | Deliverability | Recommendation |
|----------|------------------|-------|----------------|--------------|
| Gmail SMTP | Medium | Free | Good | ✅ Good for personal use |
| SendGrid | Low | Free tier | Excellent | ✅ Best for production |
| Ethereal | None | Free | Testing only | ✅ Development only |

## **🎯 Recommended Setup**

**For Development**: Use Ethereal (no setup required)
**For Production**: Use Gmail SMTP with App Password

## **📋 Complete Checklist**

- [ ] Enable 2FA on Gmail account
- [ ] Generate App Password from https://myaccount.google.com/apppasswords
- [ ] Update EMAIL_USER in .env.local
- [ ] Update EMAIL_PASS in .env.local (16-character app password)
- [ ] Test forgot password flow
- [ ] Test user registration
- [ ] Check emails are received in Gmail

**🎉 Once configured, your app will send real emails via Gmail!**
