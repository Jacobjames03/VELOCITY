import User from '../models/User.js';
import Car from '../models/Car.js';

// @desc    Get Admin Dashboard Stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getStats = async (req, res, next) => {
    try {
        const userCount = await User.countDocuments();
        const carCount = await Car.countDocuments();

        // Calculate total value of all listed cars
        const cars = await Car.find({});
        const totalValue = cars.reduce((acc, car) => acc + (car.price || 0), 0);

        // Get breakdown by brand
        const brands = await Car.aggregate([
            { $group: { _id: "$basicInfo.brand", count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 5 }
        ]);

        res.json({
            userCount,
            carCount,
            totalValue,
            brands
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find({}).sort({ createdAt: -1 });
        res.json(users);
    } catch (error) {
        next(error);
    }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);

        if (user) {
            // Optional: prevent deleting the main admin
            if (user.email === 'jacobjames44@gmail.com') {
                res.status(400);
                throw new Error('Cannot delete super admin');
            }

            // Delete user's cars as well
            await Car.deleteMany({ seller: user._id });
            await user.deleteOne();
            res.json({ message: 'User and their listings removed' });
        } else {
            res.status(404);
            throw new Error('User not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Get all content (cars)
// @route   GET /api/admin/content
// @access  Private/Admin
const getAllContent = async (req, res, next) => {
    try {
        const cars = await Car.find({})
            .populate('seller', 'name email')
            .sort({ createdAt: -1 });
        res.json(cars);
    } catch (error) {
        next(error);
    }
};

// @desc    Delete content (car)
// @route   DELETE /api/admin/content/:id
// @access  Private/Admin
const deleteContent = async (req, res, next) => {
    try {
        const car = await Car.findById(req.params.id);

        if (car) {
            await car.deleteOne();
            res.json({ message: 'Car listing removed by admin' });
        } else {
            res.status(404);
            throw new Error('Car not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Get categories (Brands/Types)
// @route   GET /api/admin/categories
// @access  Private/Admin
const getCategories = async (req, res, next) => {
    try {
        const brands = await Car.distinct('basicInfo.brand');
        // You could also get types if added later
        res.json({ brands });
    } catch (error) {
        next(error);
    }
};


export {
    getStats,
    getAllUsers,
    deleteUser,
    getAllContent,
    deleteContent,
    getCategories
};
