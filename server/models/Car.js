import mongoose from 'mongoose';

const carSchema = new mongoose.Schema({
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    contactNumber: {
        type: String,
    },
    basicInfo: {
        brand: { type: String, required: true },
        model: { type: String, required: true },
        year: { type: Number, required: true },
        trim: { type: String },
        bodyType: { type: String, required: true },
    },
    specs: {
        mileage: { type: Number, required: true },
        fuelType: { type: String, required: true }, // Petrol, Diesel, Electric, Hybrid
        transmission: { type: String, required: true }, // Manual, Automatic
        engineSize: { type: String }, // e.g. 2.0L
    },
    price: {
        type: Number,
        required: true,
    },
    images: [{
        type: String, // URLs
    }],
    description: {
        type: String,
        required: true,
    },
    bookingStatus: {
        type: String,
        enum: ['Available', 'Booked', 'Sold'],
        default: 'Available',
    },
    reservedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    bookingDate: {
        type: Date,
    },
}, {
    timestamps: true,
});

const Car = mongoose.model('Car', carSchema);
export default Car;
