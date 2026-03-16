const { Resend } = require('resend');

// Initialize Resend
const resend = new Resend(process.env.RESEND_API_KEY);

// Send password reset email
export const sendPasswordResetEmail = async ({ toEmail, resetToken }) => {
  try {
    const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/auth/reset-password?token=${resetToken}&email=${encodeURIComponent(toEmail)}`;

    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: [toEmail],
      subject: 'Password Reset Request',
      html: `
        <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto; padding: 20px;">
          <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <h2 style="color: #2c3e50; text-align: center; margin-bottom: 20px;">🔐 Password Reset</h2>
            
            <p style="color: #495057; font-size: 16px; line-height: 1.6; margin-bottom: 25px;">
              You requested a password reset for your account. Click the button below to reset your password:
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${resetUrl}"
                 style="background-color: #007bff; color: white; padding: 12px 30px; 
                        text-decoration: none; border-radius: 5px; display: inline-block; 
                        font-weight: bold; font-size:16px;">
                Reset Password
              </a>
            </div>
            
            <p style="color: #6c757d; font-size: 14px; text-align: center; margin-top: 30px;">
              This link will expire in <strong>1 hour</strong>. If you didn't request this, 
              please ignore this email.
            </p>
            
            <p style="color: #6c757d; font-size: 14px; text-align: center;">
              If the button doesn't work, copy and paste this link into your browser:
            </p>
            
            <p style="color: #6c757d; font-size: 12px; text-align: center; word-break: break-all;">
              ${resetUrl}
            </p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("❌ Resend error:", error);
      return false;
    }

    console.log(`✅ Password reset email sent to: ${toEmail}`);
    console.log(`🔗 Message ID: ${data.id}`);

    return data;
  } catch (error) {
    console.error('❌ Resend email error:', error);
    return false;
  }
};

// Send welcome email
export const sendWelcomeEmail = async ({ toEmail, name }) => {
  try {
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: [toEmail],
      subject: '🎉 Welcome to Our App!',
      html: `
        <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto; padding: 20px;">
          <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <div style="text-align: center; margin-bottom: 25px;">
              <div style="background-color: #28a745; color: white; width: 60px; height: 60px; 
                        border-radius: 50%; display: flex; align-items: center; 
                        justify-content: center; margin: 0 auto; font-size: 24px;">
                🎉
              </div>
            </div>
            
            <h2 style="color: #2c3e50; text-align: center; margin-bottom: 15px;">
              Welcome, ${name || 'there'}!
            </h2>
            
            <p style="color: #495057; font-size: 16px; line-height: 1.6; margin-bottom: 25px;">
              Thank you for creating an account with us. Your account has been successfully created 
              and you're ready to get started.
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/auth/login" 
                 style="background-color: #28a745; color: white; padding: 12px 30px; 
                        text-decoration: none; border-radius: 5px; display: inline-block; 
                        font-weight: bold; font-size: 16px;">
                Login to Your Account
              </a>
            </div>
            
            <div style="background-color: #e9ecef; padding: 15px; margin-top: 30px; border-radius: 5px;">
              <p style="color: #495057; font-size: 14px; margin: 0;">
                <strong>📧 Sent via Resend</strong> - Modern email delivery service
              </p>
            </div>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("❌ Resend welcome email error:", error);
      return false;
    }

    console.log(`✅ Welcome email sent to: ${toEmail}`);
    console.log(`🔗 Message ID: ${data.id}`);

    return data;
  } catch (error) {
    console.error('❌ Resend welcome email error:', error);
    return false;
  }
};
