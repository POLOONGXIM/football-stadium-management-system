import express from 'express';
import { getProfile, updateProfile, addFavorite, removeFavorite } from '../controllers/user.controller.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.post('/favorites/:fieldId', protect, addFavorite);
router.delete('/favorites/:fieldId', protect, removeFavorite);

export default router;
