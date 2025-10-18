import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking } from '../bookings/bookings.entity';
import { User } from '../modules/users/user.entity';
import { Property } from '../properties/property.entity';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private bookingsRepository: Repository<Booking>,
  ) {}

  create(user: User, property: Property, startDate: string, endDate: string, totalPrice: number): Promise<Booking> {
    const booking = this.bookingsRepository.create({
      user,
      property,
      startDate,
      endDate,
      totalPrice,
      status: 'pending',
    });
    return this.bookingsRepository.save(booking);
  }

  findAll(): Promise<Booking[]> {
    return this.bookingsRepository.find({ relations: ['user', 'property'] });
  }

  // تم تعديل الدالة findOne لتصبح async وترمي استثناء إذا لم تجد الحجز
  async findOne(id: number): Promise<Booking> {
    const booking = await this.bookingsRepository.findOne({ where: { id }, relations: ['user', 'property'] });
    if (!booking) {
      throw new NotFoundException(`Booking with id ${id} not found`);
    }
    return booking;
  }

  async remove(id: number): Promise<void> {
    const booking = await this.findOne(id); // ستُرمى استثناء إذا لم يوجد الحجز
    await this.bookingsRepository.remove(booking);
  }
}
