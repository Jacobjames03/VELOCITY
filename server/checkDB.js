import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Car from './models/Car.js';

dotenv.config();

const checkDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB");

        const count = await Car.countDocuments();
        console.log(`Total Cars in DB: ${count}`);

        if (count > 0) {
            const brands = await Car.distinct('basicInfo.brand');
            console.log("Available Brands:", brands);
            const models = await Car.distinct('basicInfo.model');
            console.log("Available Models:", models);
        }

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

checkDB();
