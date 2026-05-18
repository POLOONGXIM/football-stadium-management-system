import Voucher from '../models/Voucher.model.js';

export const getVouchers = async (req, res, next) => {
  try {
    const vouchers = await Voucher.find({
      isActive: true,
      startDate: { $lte: new Date() },
      endDate: { $gte: new Date() }
    }).select('-usedBy');
    res.json({ success: true, data: vouchers });
  } catch (error) {
    next(error);
  }
};

export const validateVoucher = async (req, res, next) => {
  try {
    const { code, amount } = req.body;
    const voucher = await Voucher.findOne({
      code: code.toUpperCase(),
      isActive: true,
      startDate: { $lte: new Date() },
      endDate: { $gte: new Date() }
    });

    if (!voucher) {
      return res.status(404).json({ success: false, message: 'Voucher không hợp lệ' });
    }

    if (voucher.usageLimit && voucher.usageCount >= voucher.usageLimit) {
      return res.status(400).json({ success: false, message: 'Voucher đã hết lượt' });
    }

    if (amount < voucher.minOrderAmount) {
      return res.status(400).json({ 
        success: false, 
        message: `Đơn hàng tối thiểu ${voucher.minOrderAmount}đ` 
      });
    }

    let discount = 0;
    if (voucher.discountType === 'percentage') {
      discount = (amount * voucher.discountValue) / 100;
      if (voucher.maxDiscount) discount = Math.min(discount, voucher.maxDiscount);
    } else {
      discount = voucher.discountValue;
    }

    res.json({ success: true, data: { voucher, discount } });
  } catch (error) {
    next(error);
  }
};

export const createVoucher = async (req, res, next) => {
  try {
    const voucher = await Voucher.create({
      ...req.body,
      createdBy: req.user.id
    });
    res.status(201).json({ success: true, data: voucher });
  } catch (error) {
    next(error);
  }
};
