import mongoose from 'mongoose';

const fieldSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Vui lòng nhập tên sân'],
    trim: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['5-a-side', '7-a-side', '11-a-side'],
    required: [true, 'Vui lòng chọn loại sân']
  },
  description: {
    type: String,
    required: [true, 'Vui lòng nhập mô tả']
  },
  address: {
    street: {
      type: String,
      required: true
    },
    district: {
      type: String,
      required: true
    },
    city: {
      type: String,
      required: true
    },
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  images: [{
    type: String
  }],
  amenities: [{
    type: String,
    enum: ['wifi', 'parking', 'canteen', 'changing_room', 'lighting', 'shower', 'locker', 'tribune']
  }],
  priceList: [{
    timeSlot: {
      start: String,
      end: String
    },
    price: {
      type: Number,
      required: true
    },
    dayType: {
      type: String,
      enum: ['weekday', 'weekend', 'holiday'],
      default: 'weekday'
    }
  }],
  openingHours: {
    start: {
      type: String,
      required: true
    },
    end: {
      type: String,
      required: true
    }
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['active', 'maintenance', 'inactive'],
    default: 'active'
  },
  maintenanceNote: String,
  isVerified: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Index for location-based queries
fieldSchema.index({ 'address.coordinates': '2dsphere' });

const Field = mongoose.model('Field', fieldSchema);

export default Field;
