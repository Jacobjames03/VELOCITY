import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';
import {
    getStats,
    getAllUsers,
    deleteUser,
    getAllContent,
    deleteContent,
    getCategories
} from '../controllers/adminController.js';

const router = express.Router();

router.use(protect); // All routes protected
router.use(admin); // All routes admin only

router.get('/stats', getStats);
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.get('/content', getAllContent);
router.delete('/content/:id', deleteContent);
router.get('/categories', getCategories);

export default router;
