import express from 'express';
import { getVouchers, validateVoucher, createVoucher } from '../controllers/voucher.controller.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getVouchers);
router.post('/validate', protect, validateVoucher);
router.post('/', protect, authorize('admin'), createVoucher);

export default router;
