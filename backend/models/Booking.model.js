import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  field: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Field',
    required: true
  },
  date: {
    type: Date,
    required: [true, 'Vui lòng chọn ngày']
  },
  timeSlots: [{
    start: String,
    end: String,
    price: Number
  }],
  additionalServices: [{
    service: {
      type: String,
      enum: ['water', 'bib', 'ball', 'referee', 'shoes']
    },
    quantity: Number,
    price: Number
  }],
  totalAmount: {
    type: Number,
    required: true
  },
  discount: {
    type: Number,
    default: 0
  },
  finalAmount: {
    type: Number,
    required: true
  },
  voucher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Voucher'
  },
  paymentMethod: {
    type: String,
    enum: ['cash', 'online', 'bank_transfer'],
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'refunded', 'failed'],
    default: 'pending'
  },
  paymentDetails: {
    transactionId: String,
    paidAt: Date
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'checked_in', 'completed', 'cancelled'],
    default: 'pending'
  },
  qrCode: {
    type: String
  },
  checkInTime: Date,
  cancellationReason: String,
  cancelledAt: Date,
  refundStatus: {
    type: String,
    enum: ['none', 'requested', 'processing', 'completed', 'rejected'],
    default: 'none'
  },
  refundAmount: Number,
  refundedAt: Date,
  notes: String
}, {
  timestamps: true
});

// Index for efficient queries
bookingSchema.index({ user: 1, date: -1 });
bookingSchema.index({ field: 1, date: 1 });
bookingSchema.index({ status: 1 });

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;
