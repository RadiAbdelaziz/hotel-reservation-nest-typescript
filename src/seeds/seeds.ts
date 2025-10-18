// src/seeds/seed.ts
import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import bcrypt from 'bcrypt';
import { DataSource } from 'typeorm';
import Stripe from 'stripe';
import { typeOrmConfig } from '../config/database.config'; // عدّل المسار إن احتاج
import { User } from '../modules/users/user.entity';
import { Property } from '../properties/property.entity';
// import { Room } from '../rooms/room.entity';
import { Room } from '../rooms/room.entity';
// import { Booking } from '../bookings/booking.entity';
import { Booking } from '../bookings/bookings.entity';
import { AppModule } from '../app.module';



async function bootstrap() {
  // ✅ أنشئ سياق التطبيق بدون تشغيل السيرفر
  const app = await NestFactory.createApplicationContext(AppModule);
  const dataSource = app.get(DataSource);

  const userRepo = dataSource.getRepository(User);
  const propertyRepo = dataSource.getRepository(Property);
  const bookingRepo = dataSource.getRepository(Booking);

  // 🧍‍♂️ إنشاء المستخدمين
  const admin = userRepo.create({
    name: 'إدارة النظام',
    email: 'admin@hotelhub.com',
    password: await bcrypt.hash('Admin@123', 10),
    role: 'admin',
  } as Partial<User>);

  const merchant1 = userRepo.create({
    name: 'شركة النخيل للفنادق',
    email: 'merchant@palmhotels.com',
    password: await bcrypt.hash('Merchant@123', 10),
    role: 'merchant',
  } as Partial<User>);

  const customer1 = userRepo.create({
    name: 'محمد الأحمد',
    email: 'mohammad@gmail.com',
    password: await bcrypt.hash('Customer@123', 10),
    role: 'customer',
  } as Partial<User>);

  await userRepo.save([admin, merchant1, customer1]);

  // 🏨 إنشاء العقارات
  const property1 = propertyRepo.create({
    name: 'فندق النخيل الفاخر',
    location: 'دبي، الإمارات',
    pricePerNight: 450,
    merchant: merchant1,
  } as Partial<Property>);

  const property2 = propertyRepo.create({
    name: 'منتجع البحر الذهبي',
    location: 'جدة، السعودية',
    pricePerNight: 380,
    merchant: merchant1,
  } as Partial<Property>);

  await propertyRepo.save([property1, property2]);

  // 📅 إنشاء الحجوزات
  const booking1 = bookingRepo.create({
    customer: customer1,
    property: property1,
    startDate: new Date('2025-11-10'),
    endDate: new Date('2025-11-14'),
    status: 'accepted',
  } as Partial<Booking>);

  await bookingRepo.save(booking1);

  console.log('✅ تمت تعبئة قاعدة البيانات ببيانات واقعية بنجاح.');
  await app.close();
}

bootstrap();