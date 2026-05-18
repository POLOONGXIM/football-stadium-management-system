import express from 'express';
import { getReviews, createReview } from '../controllers/review.controller.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/').post(protect, createReview);
router.get('/field/:fieldId', getReviews);

export default router;
