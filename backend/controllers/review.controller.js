import Review from '../models/Review.model.js';
import Field from '../models/Field.model.js';
import Booking from '../models/Booking.model.js';

export const getReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ field: req.params.fieldId })
      .populate('user', 'name avatar')
      .sort('-createdAt');
    res.json({ success: true, data: reviews });
  } catch (error) {
    next(error);
  }
};

export const createReview = async (req, res, next) => {
  try {
    const { bookingId, rating, comment } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking || booking.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Không hợp lệ' });
    }

    if (booking.status !== 'completed') {
      return res.status(400).json({ success: false, message: 'Chỉ đánh giá sau khi hoàn thành' });
    }

    const review = await Review.create({
      user: req.user.id,
      field: booking.field,
      booking: bookingId,
      rating,
      comment
    });

    // Update field rating
    const reviews = await Review.find({ field: booking.field });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    await Field.findByIdAndUpdate(booking.field, {
      rating: avgRating,
      reviewCount: reviews.length
    });

    res.status(201).json({ success: true, data: review });
  } catch (error) {
    next(error);
  }
};
