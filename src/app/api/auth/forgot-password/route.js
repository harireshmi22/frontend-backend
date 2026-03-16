import { dbConnect } from "@/lib/dbConnect";
import User from "@/model/User";
import crypto from "crypto";
import { NextResponse } from "next/server";
import { sendPasswordResetEmail } from "@/lib/resend-email";

export const POST = async (req) => {
  try {
    await dbConnect();

    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // Find user by email
    const user = await User.findOne({ email });

    // Always return generic message to avoid email enumeration
    if (!user) {
      return NextResponse.json({
        message: 'If an account with this email exists, a password reset link has been sent.'
      }, { status: 200 });
    }

    // Generate secure reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');

    // Set expiry time (1 hour from now)
    const resetTokenExpiry = new Date(Date.now() + 60 * 60 * 1000);

    // Store hashed token and expiry on user record
    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpiry = resetTokenExpiry;
    await user.save();

    // Create reset link
    const resetLink = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/auth/reset-password?token=${resetToken}&email=${encodeURIComponent(email)}`;

    // Send email using Resend
    const emailSent = await sendPasswordResetEmail({
      toEmail: email,
      resetToken: resetToken
    });

    if (!emailSent) {
      return NextResponse.json({
        error: 'Failed to send reset email. Please try again.'
      }, { status: 500 });
    }

    // Always return generic success message
    return NextResponse.json({
      message: 'If an account with this email exists, a password reset link has been sent.'
    }, { status: 200 });

  } catch (error) {
    console.error('Forgot password error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
};
