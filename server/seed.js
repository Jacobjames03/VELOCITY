import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Car from './models/Car.js';
import User from './models/User.js';
import { carSeedData } from './data/carSeedData.js';

dotenv.config();

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB");

        // 1. Get a user to assign cars to
        const user = await User.findOne({});
        if (!user) {
            console.error("No users found! Please create a user first (Sign up on the frontend).");
            process.exit(1);
        }

        console.log(`Assigning cars to user: ${user.name} (${user.email})`);

        // 2. Clear existing cars (Optional - requested in prompt)
        await Car.deleteMany({});
        console.log("Cleared existing car listings.");

        // 3. Prepare data with seller ID
        const carsWithSeller = carSeedData.map(car => ({
            ...car,
            seller: user._id
        }));

        // 4. Insert Data
        await Car.insertMany(carsWithSeller);
        console.log(`✅ Successfully added ${carsWithSeller.length} Indian Cars to AutoTrade!`);

        process.exit(0);
    } catch (error) {
        console.error("Seed Error:", error);
        process.exit(1);
    }
};

seedDB();
