import express from 'express';
import { getStats, getRevenue } from '../controllers/stats.controller.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, authorize('admin', 'field_owner'), getStats);
router.get('/revenue', protect, authorize('admin', 'field_owner'), getRevenue);

export default router;
