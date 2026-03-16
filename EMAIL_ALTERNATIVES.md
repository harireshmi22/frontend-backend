# 📧 Free Email Alternatives (Easy Setup)

## **Option 1: Gmail SMTP + App Password (Still Working)**

### **How to Get App Password**:
1. Enable 2FA on your Gmail account
2. Go to: https://myaccount.google.com/apppasswords
3. Select "Mail" → "Other (Custom name)"
4. Enter "Next.js App"
5. **Copy the 16-character password**

### **Setup**:
```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=xxxx-xxxx-xxxx-xxxx  # 16-digit app password
```

---

## **Option 2: Mailtrap (Free for Development)**

### **Why Mailtrap?**
- ✅ 100 free emails/month
- ✅ No credit card required
- ✅ Easy setup
- ✅ Perfect for testing

### **Setup**:
```bash
npm install mailtrap
```

```env
MAILTRAP_API_KEY=your-api-key
MAILTRAP_SENDER=your-email@domain.com
```

---

## **Option 3: Resend (Modern & Simple)**

### **Why Resend?**
- ✅ 3000 free emails/month
- ✅ Modern API
- ✅ Easy setup
- ✅ High deliverability

### **Setup**:
```bash
npm install resend
```

```env
RESEND_API_KEY=re_your-api-key
RESEND_FROM_EMAIL=your-email@domain.com
```

---

## **Option 4: Ethereal Email (Testing Only)**

### **Why Ethereal?**
- ✅ Completely free
- ✅ No signup required
- ✅ Perfect for development
- ✅ Shows emails in browser

### **Setup**:
```bash
npm install ethereal
```

---

## **Option 5: Gmail with Less Secure Apps (Quick Fix)**

### **Enable Less Secure Apps**:
1. Go to: https://myaccount.google.com/lesssecureapps
2. Turn ON "Allow less secure apps"
3. Use your regular Gmail password

### **Setup**:
```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-regular-password
```

---

## **🎯 My Recommendation: Ethereal for Testing**

Ethereal is perfect for development:

1. **No signup required**
2. **Completely free**
3. **Shows all emails in browser**
4. **Easy to implement**

Let me set it up for you!
