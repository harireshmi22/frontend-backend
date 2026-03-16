import { dbConnect } from "@/lib/dbConnect";
import User from "@/model/User";
import crypto from "crypto";
import { NextResponse } from "next/server";

export const POST = async (req) => {
  try {
    await dbConnect();

    const { email, token } = await req.json();

    if (!email || !token) {
      return NextResponse.json({ error: 'Email and token are required' }, { status: 400 });
    }

    // Hash the incoming token to compare with stored hash
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

    // Find user with matching email and valid token
    const user = await User.findOne({
      email,
      resetPasswordToken: hashedToken,
      resetPasswordExpiry: { $gt: new Date() }
    });

    if (!user) {
      return NextResponse.json({ 
        error: 'Invalid or expired reset token' 
      }, { status: 400 });
    }

    return NextResponse.json({ 
      message: 'Token is valid' 
    }, { status: 200 });

  } catch (error) {
    console.error('Verify reset token error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
};
