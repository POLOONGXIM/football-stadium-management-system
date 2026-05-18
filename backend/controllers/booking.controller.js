import Booking from '../models/Booking.model.js';
import Field from '../models/Field.model.js';
import Voucher from '../models/Voucher.model.js';
import Notification from '../models/Notification.model.js';
import sendEmail from '../utils/sendEmail.js';
import crypto from 'crypto';

// @desc    Get all bookings for user
// @route   GET /api/bookings
// @access  Private
export const getBookings = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    const query = { user: req.user.id };
    if (status) query.status = status;

    const bookings = await Booking.find(query)
      .populate('field', 'name address images')
      .populate('user', 'name email phone')
      .sort('-createdAt')
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Booking.countDocuments(query);

    res.json({
      success: true,
      count: bookings.length,
      total: count,
      data: bookings
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
export const getBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('field')
      .populate('user', 'name email phone')
      .populate('voucher');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy đơn đặt sân'
      });
    }

    // Make sure user owns booking or is admin
    if (booking.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Bạn không có quyền xem đơn đặt này'
      });
    }

    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create booking
// @route   POST /api/bookings
// @access  Private
export const createBooking = async (req, res, next) => {
  try {
    const { fieldId, date, timeSlots, additionalServices, voucherCode, paymentMethod } = req.body;

    // Check field exists
    const field = await Field.findById(fieldId);
    if (!field) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy sân'
      });
    }

    // Check availability
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const existingBookings = await Booking.find({
      field: fieldId,
      date: { $gte: startOfDay, $lte: endOfDay },
      status: { $in: ['pending', 'confirmed', 'checked_in'] }
    });

    const bookedSlots = existingBookings.flatMap(b => 
      b.timeSlots.map(s => `${s.start}-${s.end}`)
    );

    for (const slot of timeSlots) {
      if (bookedSlots.includes(`${slot.start}-${slot.end}`)) {
        return res.status(400).json({
          success: false,
          message: `Khung giờ ${slot.start}-${slot.end} đã được đặt`
        });
      }
    }

    // Calculate total
    let totalAmount = timeSlots.reduce((sum, slot) => sum + slot.price, 0);
    
    if (additionalServices) {
      totalAmount += additionalServices.reduce((sum, service) => 
        sum + (service.price * service.quantity), 0
      );
    }

    let discount = 0;
    let voucherId = null;

    // Apply voucher
    if (voucherCode) {
      const voucher = await Voucher.findOne({ 
        code: voucherCode.toUpperCase(),
        isActive: true,
        startDate: { $lte: new Date() },
        endDate: { $gte: new Date() }
      });

      if (voucher) {
        // Check usage limit
        if (voucher.usageLimit && voucher.usageCount >= voucher.usageLimit) {
          return res.status(400).json({
            success: false,
            message: 'Voucher đã hết lượt sử dụng'
          });
        }

        // Check min order amount
        if (totalAmount < voucher.minOrderAmount) {
          return res.status(400).json({
            success: false,
            message: `Đơn hàng tối thiểu ${voucher.minOrderAmount}đ`
          });
        }

        // Calculate discount
        if (voucher.discountType === 'percentage') {
          discount = (totalAmount * voucher.discountValue) / 100;
          if (voucher.maxDiscount) {
            discount = Math.min(discount, voucher.maxDiscount);
          }
        } else {
          discount = voucher.discountValue;
        }

        voucherId = voucher._id;
      }
    }

    const finalAmount = totalAmount - discount;

    // Generate QR code
    const qrCode = crypto.randomBytes(16).toString('hex');

    // Create booking
    const booking = await Booking.create({
      user: req.user.id,
      field: fieldId,
      date,
      timeSlots,
      additionalServices,
      totalAmount,
      discount,
      finalAmount,
      voucher: voucherId,
      paymentMethod,
      qrCode,
      status: paymentMethod === 'cash' ? 'confirmed' : 'pending'
    });

    // Update voucher usage
    if (voucherId) {
      await Voucher.findByIdAndUpdate(voucherId, {
        $inc: { usageCount: 1 },
        $push: {
          usedBy: {
            user: req.user.id,
            usedAt: new Date(),
            booking: booking._id
          }
        }
      });
    }

    // Create notification
    await Notification.create({
      user: req.user.id,
      type: 'booking_confirmed',
      title: 'Đặt sân thành công',
      message: `Bạn đã đặt sân ${field.name} thành công`,
      data: { bookingId: booking._id }
    });

    // Send email
    try {
      await sendEmail({
        email: req.user.email,
        subject: 'Xác nhận đặt sân',
        html: `
          <h1>Đặt sân thành công!</h1>
          <p>Cảm ơn bạn đã đặt sân tại ${field.name}</p>
          <p><strong>Ngày:</strong> ${new Date(date).toLocaleDateString('vi-VN')}</p>
          <p><strong>Giờ:</strong> ${timeSlots.map(s => `${s.start}-${s.end}`).join(', ')}</p>
          <p><strong>Tổng tiền:</strong> ${finalAmount.toLocaleString('vi-VN')}đ</p>
          <p><strong>Mã QR:</strong> ${qrCode}</p>
        `
      });
    } catch (error) {
      console.log('Email error:', error);
    }

    res.status(201).json({
      success: true,
      data: booking
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update booking
// @route   PUT /api/bookings/:id
// @access  Private
export const updateBooking = async (req, res, next) => {
  try {
    let booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy đơn đặt sân'
      });
    }

    // Make sure user owns booking
    if (booking.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Bạn không có quyền cập nhật đơn đặt này'
      });
    }

    booking = await Booking.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
export const cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy đơn đặt sân'
      });
    }

    // Make sure user owns booking
    if (booking.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Bạn không có quyền hủy đơn đặt này'
      });
    }

    // Check if can cancel (at least 24 hours before)
    const hoursDiff = (new Date(booking.date) - new Date()) / (1000 * 60 * 60);
    
    if (hoursDiff < 24) {
      return res.status(400).json({
        success: false,
        message: 'Chỉ có thể hủy trước 24 giờ'
      });
    }

    booking.status = 'cancelled';
    booking.cancellationReason = req.body.reason;
    booking.cancelledAt = new Date();
    booking.refundStatus = booking.paymentStatus === 'paid' ? 'requested' : 'none';
    
    await booking.save();

    // Create notification
    await Notification.create({
      user: req.user.id,
      type: 'booking_cancelled',
      title: 'Đã hủy đặt sân',
      message: 'Đơn đặt sân của bạn đã được hủy',
      data: { bookingId: booking._id }
    });

    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Check in booking
// @route   PUT /api/bookings/:id/check-in
// @access  Private (staff, field_owner, admin)
export const checkIn = async (req, res, next) => {
  try {
    const { qrCode } = req.body;

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy đơn đặt sân'
      });
    }

    if (booking.qrCode !== qrCode) {
      return res.status(400).json({
        success: false,
        message: 'Mã QR không đúng'
      });
    }

    booking.status = 'checked_in';
    booking.checkInTime = new Date();
    await booking.save();

    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    next(error);
  }
};
