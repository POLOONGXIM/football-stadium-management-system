import express from 'express';
import {
  getBookings,
  getBooking,
  createBooking,
  updateBooking,
  cancelBooking,
  checkIn
} from '../controllers/booking.controller.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(protect, getBookings)
  .post(protect, createBooking);

router.route('/:id')
  .get(protect, getBooking)
  .put(protect, updateBooking);

router.put('/:id/cancel', protect, cancelBooking);
router.put('/:id/check-in', protect, authorize('staff', 'field_owner', 'admin'), checkIn);

export default router;
