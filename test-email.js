// Quick test for Nodemailer configuration
const nodemailer = require('nodemailer');
require('dotenv').config({ path: '.env.local' });

async function testEmailConfig() {
  console.log('📧 Testing Nodemailer Configuration...\n');
  
  // Check environment variables
  console.log('Environment Variables:');
  console.log('EMAIL_USER:', process.env.EMAIL_USER ? '✅ Set' : '❌ Missing');
  console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? '✅ Set' : '❌ Missing');
  console.log('NEXT_PUBLIC_APP_URL:', process.env.NEXT_PUBLIC_APP_URL || '❌ Missing');
  
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('\n❌ Please set EMAIL_USER and EMAIL_PASS in .env.local');
    return;
  }

  // Test email configuration
  try {
    const transporter = nodemailer.createTransporter({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    console.log('\n🔧 Testing transporter configuration...');
    
    // Verify connection
    await transporter.verify();
    console.log('✅ Transporter verified successfully');
    
    // Send test email
    console.log('\n📨 Sending test email...');
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Send to yourself for testing
      subject: '✅ Nodemailer Test Successful',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #28a745;">🎉 Email Configuration Working!</h2>
          <p>Your Nodemailer setup is working correctly.</p>
          <p>Time: ${new Date().toLocaleString()}</p>
          <hr style="margin: 20px 0; border: 1px solid #eee;">
          <p style="color: #666; font-size: 14px;">
            This is a test email from your Next.js application.
          </p>
        </div>
      `,
    });
    
    console.log('✅ Test email sent successfully!');
    console.log('📬 Check your inbox for the test email');
    
  } catch (error) {
    console.error('\n❌ Email test failed:', error.message);
    
    if (error.code === 'EAUTH') {
      console.log('\n🔧 Gmail Authentication Issues:');
      console.log('1. Make sure 2FA is enabled on your Gmail account');
      console.log('2. Use an App Password (not your regular password)');
      console.log('3. Generate App Password: https://myaccount.google.com/apppasswords');
    }
    
    if (error.code === 'ECONNECTION') {
      console.log('\n🔧 Connection Issues:');
      console.log('1. Check your internet connection');
      console.log('2. Try alternative SMTP configuration');
      console.log('3. Make sure Gmail allows less secure apps or use App Password');
    }
  }
}

testEmailConfig();
