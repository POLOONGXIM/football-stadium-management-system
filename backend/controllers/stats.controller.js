import Booking from '../models/Booking.model.js';
import User from '../models/User.model.js';
import Field from '../models/Field.model.js';

export const getStats = async (req, res, next) => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const [totalBookings, monthlyBookings, totalRevenue, monthlyRevenue, totalUsers, totalFields] = await Promise.all([
      Booking.countDocuments({ status: { $in: ['confirmed', 'completed'] } }),
      Booking.countDocuments({ 
        status: { $in: ['confirmed', 'completed'] },
        createdAt: { $gte: startOfMonth }
      }),
      Booking.aggregate([
        { $match: { paymentStatus: 'paid' } },
        { $group: { _id: null, total: { $sum: '$finalAmount' } } }
      ]),
      Booking.aggregate([
        { 
          $match: { 
            paymentStatus: 'paid',
            createdAt: { $gte: startOfMonth }
          } 
        },
        { $group: { _id: null, total: { $sum: '$finalAmount' } } }
      ]),
      User.countDocuments({ role: 'customer' }),
      Field.countDocuments({ status: 'active' })
    ]);

    res.json({
      success: true,
      data: {
        totalBookings,
        monthlyBookings,
        totalRevenue: totalRevenue[0]?.total || 0,
        monthlyRevenue: monthlyRevenue[0]?.total || 0,
        totalUsers,
        totalFields
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getRevenue = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;
    
    const match = {
      paymentStatus: 'paid',
      'paymentDetails.paidAt': {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      }
    };

    const revenue = await Booking.aggregate([
      { $match: match },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$paymentDetails.paidAt' } },
          total: { $sum: '$finalAmount' },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({ success: true, data: revenue });
  } catch (error) {
    next(error);
  }
};
