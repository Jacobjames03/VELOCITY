import express from 'express';
import { createCar, getCars, getUserCars, getCarById, deleteCar, getBrands, getModels, bookCar, updateCar, cancelBooking } from '../controllers/carController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
    .post(protect, createCar)
    .get(getCars);

router.get('/utils/brands', getBrands);
router.get('/utils/models', getModels);

router.get('/user', protect, getUserCars);

// Specific action routes
router.post('/:id/book', protect, bookCar);
router.post('/:id/cancel-booking', protect, cancelBooking);

router.route('/:id')
    .get(getCarById)
    .delete(protect, deleteCar)
    .put(protect, updateCar);

export default router;
