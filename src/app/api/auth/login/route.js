import { dbConnect } from "@/lib/dbConnect";
import User from "@/model/User";
import bcryptjs from "bcryptjs";

export const POST = async (req) => {
    try {
        await dbConnect();
        const { email, password } = await req.json();

        // 1. Check if user exists 
        // TODO: Add proper error handling
        const user = await User.findOne({ email });

        if (!user) {
            return Response.json({ error: 'User not found' }, { status: 404 })
        }

        // TODO: Hash the password before comparing
        // TODO: Use bcrypt or similar for password hashing
        const isPasswordCorrect = await bcryptjs.compare(password, user.password)
        if (!isPasswordCorrect) {
            return Response.json({ error: 'Invalid password' }, { status: 401 })
        }

        // 3. Return success
        // TODO: Add proper error handling
        return Response.json({ message: 'Login successful' }, { status: 200 })

    } catch (error) {
        console.error(error)
        return Response.json({ error: 'Internal server error' }, { status: 500 })
    }
}
