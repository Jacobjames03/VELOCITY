import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const makeAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB");

        const email = 'jacobjames44@gmail.com';
        const user = await User.findOne({ email });

        if (user) {
            user.isAdmin = true;
            user.password = 'admin123'; // Reset password to known value
            await user.save();
            console.log(`✅ Success! User ${user.name} (${user.email}) is now an Admin.`);
            console.log(`🔑 Credentials -> Email: ${email}, Password: admin123`);
        } else {
            console.log(`❌ User with email ${email} not found.`);
        }

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

makeAdmin();
