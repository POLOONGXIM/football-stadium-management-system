import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.model.js';
import Field from '../models/Field.model.js';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    // Xóa dữ liệu cũ
    await User.deleteMany();
    await Field.deleteMany();
    console.log('Đã xóa dữ liệu cũ');

    // Tạo admin user
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@footballbooking.vn',
      phone: '0901234567',
      password: 'admin123',
      role: 'admin'
    });
    console.log('✓ Đã tạo admin user');

    // Tạo field owner
    const owner = await User.create({
      name: 'Chủ Sân',
      email: 'owner@footballbooking.vn',
      phone: '0901234568',
      password: 'owner123',
      role: 'field_owner'
    });
    console.log('✓ Đã tạo field owner');

    // Tạo customer
    const customer = await User.create({
      name: 'Nguyễn Văn A',
      email: 'customer@footballbooking.vn',
      phone: '0901234569',
      password: 'customer123',
      role: 'customer'
    });
    console.log('✓ Đã tạo customer');

    // Tạo sân bóng mẫu
    const fields = await Field.insertMany([
      {
        name: 'Sân Bóng Thành Phố',
        owner: owner._id,
        type: '5-a-side',
        description: 'Sân bóng đá chất lượng cao với cỏ nhân tạo thế hệ mới',
        address: {
          street: '123 Đường Lê Lợi',
          district: 'Quận 1',
          city: 'TP.HCM',
          coordinates: { lat: 10.7769, lng: 106.7009 }
        },
        images: ['field1.jpg', 'field2.jpg'],
        amenities: ['wifi', 'parking', 'changing_room', 'lighting'],
        priceList: [
          { timeSlot: { start: '06:00', end: '12:00' }, price: 250000, dayType: 'weekday' },
          { timeSlot: { start: '12:00', end: '17:00' }, price: 300000, dayType: 'weekday' },
          { timeSlot: { start: '17:00', end: '23:00' }, price: 400000, dayType: 'weekday' }
        ],
        openingHours: { start: '06:00', end: '23:00' },
        rating: 4.8,
        reviewCount: 156,
        status: 'active',
        isVerified: true
      },
      {
        name: 'Sân Bóng Riverside',
        owner: owner._id,
        type: '7-a-side',
        description: 'Sân bóng view sông, không gian thoáng mát',
        address: {
          street: '456 Đường Nguyễn Văn Hưởng',
          district: 'Quận 2',
          city: 'TP.HCM',
          coordinates: { lat: 10.7891, lng: 106.7456 }
        },
        images: ['field3.jpg'],
        amenities: ['wifi', 'parking', 'canteen', 'changing_room', 'lighting'],
        priceList: [
          { timeSlot: { start: '06:00', end: '12:00' }, price: 300000, dayType: 'weekday' },
          { timeSlot: { start: '12:00', end: '17:00' }, price: 400000, dayType: 'weekday' },
          { timeSlot: { start: '17:00', end: '23:00' }, price: 500000, dayType: 'weekday' }
        ],
        openingHours: { start: '06:00', end: '23:00' },
        rating: 4.9,
        reviewCount: 203,
        status: 'active',
        isVerified: true
      },
      {
        name: 'Sân Bóng Green Park',
        owner: owner._id,
        type: '5-a-side',
        description: 'Sân bóng trong công viên, môi trường xanh',
        address: {
          street: '789 Đường Võ Văn Tần',
          district: 'Quận 3',
          city: 'TP.HCM',
          coordinates: { lat: 10.7756, lng: 106.6917 }
        },
        images: ['field4.jpg'],
        amenities: ['parking', 'changing_room', 'lighting'],
        priceList: [
          { timeSlot: { start: '06:00', end: '12:00' }, price: 200000, dayType: 'weekday' },
          { timeSlot: { start: '12:00', end: '17:00' }, price: 300000, dayType: 'weekday' },
          { timeSlot: { start: '17:00', end: '23:00' }, price: 350000, dayType: 'weekday' }
        ],
        openingHours: { start: '06:00', end: '23:00' },
        rating: 4.7,
        reviewCount: 128,
        status: 'active',
        isVerified: true
      }
    ]);
    console.log('✓ Đã tạo 3 sân bóng mẫu');

    console.log('\n=== DỮ LIỆU ĐĂNG NHẬP ===');
    console.log('Admin:');
    console.log('  Email: admin@footballbooking.vn');
    console.log('  Password: admin123');
    console.log('\nField Owner:');
    console.log('  Email: owner@footballbooking.vn');
    console.log('  Password: owner123');
    console.log('\nCustomer:');
    console.log('  Email: customer@footballbooking.vn');
    console.log('  Password: customer123');
    console.log('\n✅ Seed data thành công!');

    process.exit(0);
  } catch (error) {
    console.error('Lỗi:', error);
    process.exit(1);
  }
};

seedData();
