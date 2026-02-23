import Car from '../models/Car.js';

// @desc    Create a new car listing
// @route   POST /api/cars
// @access  Private
const createCar = async (req, res, next) => {
    try {
        const { basicInfo, specs, price, images, description, contactNumber } = req.body;

        const car = await Car.create({
            seller: req.user._id,
            basicInfo,
            specs,
            price,
            images,
            description,
            contactNumber,
        });

        res.status(201).json(car);
    } catch (error) {
        next(error);
    }
};

// @desc    Get all cars (Browsing) with Filtering
// @route   GET /api/cars
// @access  Public
const getCars = async (req, res, next) => {
    try {
        const { brand, model, maxPrice, year, search } = req.query;
        let query = {};

        if (search) {
            const searchRegex = { $regex: search, $options: 'i' };
            query.$or = [
                { 'basicInfo.brand': searchRegex },
                { 'basicInfo.model': searchRegex },
                { description: searchRegex }
            ];
        }

        if (brand) {
            query['basicInfo.brand'] = { $regex: brand, $options: 'i' };
        }
        if (model) {
            query['basicInfo.model'] = { $regex: model, $options: 'i' };
        }
        if (year) {
            query['basicInfo.year'] = Number(year);
        }
        if (maxPrice) {
            query.price = { $lte: Number(maxPrice) };
        }

        // Category / Body Type Filtering
        const { category } = req.query;
        if (category) {
            query['basicInfo.bodyType'] = { $regex: category, $options: 'i' };
        }

        const cars = await Car.find(query).sort({ createdAt: -1 }).populate('seller', 'name email');
        res.json(cars);
    } catch (error) {
        next(error);
    }
};

// @desc    Get logged in user's cars
// @route   GET /api/cars/user
// @access  Private
const getUserCars = async (req, res, next) => {
    try {
        const cars = await Car.find({ seller: req.user._id }).sort({ createdAt: -1 });
        res.json(cars);
    } catch (error) {
        next(error);
    }
};

// @desc    Get single car by ID
// @route   GET /api/cars/:id
// @access  Public
const getCarById = async (req, res, next) => {
    try {
        const car = await Car.findById(req.params.id).populate('seller', 'name email phone');

        if (car) {
            res.json(car);
        } else {
            res.status(404);
            throw new Error('Car not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Delete car
// @route   DELETE /api/cars/:id
// @access  Private
const deleteCar = async (req, res, next) => {
    try {
        const car = await Car.findById(req.params.id);

        if (!car) {
            res.status(404);
            throw new Error('Car not found');
        }

        // Ensure user owns the car
        if (car.seller.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('Not authorized to delete this listing');
        }

        await car.deleteOne();
        res.json({ message: 'Car removed' });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all unique brands
// @route   GET /api/cars/utils/brands
// @access  Public
const getBrands = async (req, res, next) => {
    try {
        const brands = await Car.distinct('basicInfo.brand');
        res.json(brands);
    } catch (error) {
        next(error);
    }
};

// @desc    Get all models for a specific brand
// @route   GET /api/cars/utils/models?brand=BrandName
// @access  Public
const getModels = async (req, res, next) => {
    try {
        const { brand } = req.query;
        if (!brand) {
            res.status(400);
            throw new Error('Brand is required');
        }
        const models = await Car.find({ 'basicInfo.brand': brand }).distinct('basicInfo.model');
        res.json(models);
    } catch (error) {
        next(error);
    }
};

// @desc    Book a car (Dummy Payment)
// @route   POST /api/cars/:id/book
// @access  Private
const bookCar = async (req, res, next) => {
    try {
        const car = await Car.findById(req.params.id);

        if (!car) {
            res.status(404);
            throw new Error('Car not found');
        }

        if (car.bookingStatus !== 'Available') {
            res.status(400);
            throw new Error('Car is already booked or sold');
        }

        // Dummy Payment processing would allow for 100% success here
        // Update car status
        car.bookingStatus = 'Booked';
        car.reservedBy = req.user._id;
        car.bookingDate = new Date();

        await car.save();

        res.json({ message: 'Payment successful! Car reserved.', car });
    } catch (error) {
        next(error);
    }
};

// @desc    Cancel a car booking
// @route   POST /api/cars/:id/cancel-booking
// @access  Private
const cancelBooking = async (req, res, next) => {
    try {
        const car = await Car.findById(req.params.id);

        if (!car) {
            res.status(404);
            throw new Error('Car not found');
        }

        if (car.bookingStatus !== 'Booked') {
            res.status(400);
            throw new Error('Car is not booked');
        }

        if (!car.reservedBy || car.reservedBy.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('Not authorized to cancel this booking');
        }

        car.bookingStatus = 'Available';
        car.reservedBy = null;
        car.bookingDate = null;

        await car.save();

        res.json({ message: 'Booking cancelled successfully', car });
    } catch (error) {
        next(error);
    }
};

// @desc    Update a car
// @route   PUT /api/cars/:id
// @access  Private
const updateCar = async (req, res, next) => {
    try {
        const { basicInfo, specs, price, images, description, contactNumber } = req.body;

        const car = await Car.findById(req.params.id);

        if (car) {
            // Check user
            if (car.seller.toString() !== req.user._id.toString()) {
                res.status(401);
                throw new Error('User not authorized');
            }

            car.basicInfo = basicInfo || car.basicInfo;
            car.specs = specs || car.specs;
            car.price = price || car.price;
            car.images = images || car.images;
            car.description = description || car.description;
            if (contactNumber !== undefined) {
                car.contactNumber = contactNumber;
            }

            const updatedCar = await car.save();
            res.json(updatedCar);
        } else {
            res.status(404);
            throw new Error('Car not found');
        }
    } catch (error) {
        next(error);
    }
};

export { createCar, getCars, getUserCars, getCarById, deleteCar, getBrands, getModels, bookCar, updateCar, cancelBooking };
