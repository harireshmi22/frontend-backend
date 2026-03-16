import { dbConnect } from "@/lib/dbConnect";
import User from "@/model/User";
import bcryptjs from "bcryptjs";
import { NextResponse } from "next/server";
import { sendWelcomeEmail } from "@/lib/resend-email";

export const POST = async (req) => {
  try {
    await dbConnect();

    // 1. Destructure request body
    const { name, email, password } = await req.json();

    // 2. Validate request body
    if (!name || !email || !password) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    // 3. Check if user already exists
    const user = await User.findOne({ email });
    if (user) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 });
    }

    // 4. Hash password
    const hashedPassword = await bcryptjs.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword });

    // 5. Create user
    await newUser.save();

    // 6. Send welcome email using Resend
    const emailSent = await sendWelcomeEmail({
      toEmail: email,
      name: name
    });

    if (!emailSent) {
      console.warn('Welcome email failed to send, but user was created successfully');
    }

    // 7. Return success response
    return NextResponse.json({
      message: 'User created successfully',
      user: {
        id: newUser._id,
        email: newUser.email,
        name: newUser.name
      }
    }, { status: 201 });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
};