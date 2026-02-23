import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const testUser = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/autotrade');
        console.log("Connected to DB");

        const email = `test${Date.now()}@example.com`;
        console.log(`Creating user with email: ${email}`);

        const user = await User.create({
            name: "Test User",
            email: email,
            password: "password123",
            phone: "+919876543210"
        });

        console.log("User created successfully:", user._id);
        process.exit(0);
    } catch (error) {
        console.error("FATAL ERROR:", error);
        process.exit(1);
    }
};

testUser();
