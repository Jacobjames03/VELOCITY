import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Car from './models/Car.js';
import User from './models/User.js';

dotenv.config();

const testCar = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB");

        // Find a user to be the seller
        const user = await User.findOne({});
        if (!user) {
            console.error("No users found to attach car to.");
            process.exit(1);
        }

        console.log(`Creating car for user: ${user.name} (${user._id})`);

        const car = await Car.create({
            seller: user._id,
            basicInfo: {
                brand: "Toyota",
                model: "Camry",
                year: 2022,
                bodyType: "Sedan"
            },
            specs: {
                mileage: 15000,
                fuelType: "Petrol",
                transmission: "Automatic",
                engineSize: "2.5L"
            },
            price: 25000,
            images: ["test-image-url.jpg"],
            description: "Test description for a great car."
        });

        console.log("Car created successfully:", car._id);
        console.log("Car Data:", car);
        process.exit(0);
    } catch (error) {
        console.error("FATAL ERROR:", error);
        process.exit(1);
    }
};

testCar();
