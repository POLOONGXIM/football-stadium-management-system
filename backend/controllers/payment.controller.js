import Stripe from 'stripe';
import Booking from '../models/Booking.model.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createPaymentIntent = async (req, res, next) => {
  try {
    const { bookingId } = req.body;
    const booking = await Booking.findById(bookingId);

    if (!booking || booking.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Không hợp lệ' });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(booking.finalAmount * 100), // Convert to cents
      currency: 'vnd',
      metadata: { bookingId: booking._id.toString() }
    });

    res.json({ success: true, clientSecret: paymentIntent.client_secret });
  } catch (error) {
    next(error);
  }
};

export const confirmPayment = async (req, res, next) => {
  try {
    const { bookingId, transactionId } = req.body;
    
    const booking = await Booking.findByIdAndUpdate(
      bookingId,
      {
        paymentStatus: 'paid',
        'paymentDetails.transactionId': transactionId,
        'paymentDetails.paidAt': new Date(),
        status: 'confirmed'
      },
      { new: true }
    );

    res.json({ success: true, data: booking });
  } catch (error) {
    next(error);
  }
};
