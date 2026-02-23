import User from '../models/User.js';

// @desc    Toggle wishlist item
// @route   POST /api/users/wishlist
// @access  Private
const toggleWishlist = async (req, res, next) => {
    const { carId } = req.body;

    try {
        const user = await User.findById(req.user._id);

        if (!user) {
            res.status(404);
            throw new Error('User not found');
        }

        // Check if car is already in wishlist
        if (user.wishlist.includes(carId)) {
            // Remove
            user.wishlist = user.wishlist.filter(id => id.toString() !== carId);
            await user.save();
            res.json({ message: 'Car removed from wishlist', wishlist: user.wishlist });
        } else {
            // Add
            user.wishlist.push(carId);
            await user.save();
            res.json({ message: 'Car added to wishlist', wishlist: user.wishlist });
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Get user wishlist
// @route   GET /api/users/wishlist
// @access  Private
const getWishlist = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id).populate('wishlist');
        res.json(user.wishlist);
    } catch (error) {
        next(error);
    }
};

export { toggleWishlist, getWishlist };
