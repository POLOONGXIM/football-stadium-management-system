import Field from '../models/Field.model.js';
import Booking from '../models/Booking.model.js';

// @desc    Get all fields
// @route   GET /api/fields
// @access  Public
export const getFields = async (req, res, next) => {
  try {
    const { 
      district, 
      type, 
      minPrice, 
      maxPrice, 
      rating, 
      amenities,
      search,
      page = 1,
      limit = 10,
      sort = '-createdAt'
    } = req.query;

    // Build query
    const query = { status: 'active' };

    if (district) query['address.district'] = district;
    if (type) query.type = type;
    if (rating) query.rating = { $gte: parseFloat(rating) };
    if (amenities) query.amenities = { $all: amenities.split(',') };
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Price filter
    if (minPrice || maxPrice) {
      query['priceList.price'] = {};
      if (minPrice) query['priceList.price'].$gte = parseFloat(minPrice);
      if (maxPrice) query['priceList.price'].$lte = parseFloat(maxPrice);
    }

    // Execute query
    const fields = await Field.find(query)
      .populate('owner', 'name email phone')
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Field.countDocuments(query);

    res.json({
      success: true,
      count: fields.length,
      total: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      data: fields
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single field
// @route   GET /api/fields/:id
// @access  Public
export const getField = async (req, res, next) => {
  try {
    const field = await Field.findById(req.params.id)
      .populate('owner', 'name email phone');

    if (!field) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy sân'
      });
    }

    res.json({
      success: true,
      data: field
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create field
// @route   POST /api/fields
// @access  Private (field_owner, admin)
export const createField = async (req, res, next) => {
  try {
    req.body.owner = req.user.id;

    const field = await Field.create(req.body);

    res.status(201).json({
      success: true,
      data: field
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update field
// @route   PUT /api/fields/:id
// @access  Private (field_owner, admin)
export const updateField = async (req, res, next) => {
  try {
    let field = await Field.findById(req.params.id);

    if (!field) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy sân'
      });
    }

    // Make sure user is field owner or admin
    if (field.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Bạn không có quyền cập nhật sân này'
      });
    }

    field = await Field.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      data: field
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete field
// @route   DELETE /api/fields/:id
// @access  Private (field_owner, admin)
export const deleteField = async (req, res, next) => {
  try {
    const field = await Field.findById(req.params.id);

    if (!field) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy sân'
      });
    }

    // Make sure user is field owner or admin
    if (field.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Bạn không có quyền xóa sân này'
      });
    }

    await field.deleteOne();

    res.json({
      success: true,
      message: 'Đã xóa sân'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get field availability
// @route   GET /api/fields/:id/availability
// @access  Public
export const getFieldAvailability = async (req, res, next) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng chọn ngày'
      });
    }

    const field = await Field.findById(req.params.id);

    if (!field) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy sân'
      });
    }

    // Get bookings for this field on the specified date
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const bookings = await Booking.find({
      field: req.params.id,
      date: {
        $gte: startOfDay,
        $lte: endOfDay
      },
      status: { $in: ['pending', 'confirmed', 'checked_in'] }
    });

    // Get booked time slots
    const bookedSlots = bookings.flatMap(booking => 
      booking.timeSlots.map(slot => `${slot.start}-${slot.end}`)
    );

    // Return availability
    const availability = field.priceList.map(priceItem => ({
      timeSlot: `${priceItem.timeSlot.start}-${priceItem.timeSlot.end}`,
      price: priceItem.price,
      available: !bookedSlots.includes(`${priceItem.timeSlot.start}-${priceItem.timeSlot.end}`)
    }));

    res.json({
      success: true,
      data: availability
    });
  } catch (error) {
    next(error);
  }
};
