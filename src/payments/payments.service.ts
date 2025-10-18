import { Injectable, NotFoundException } from '@nestjs/common';
import { Booking } from '../bookings/bookings.entity';

@Injectable()
export class PaymentsService {
  // هنا يمكن ربط Stripe أو أي بوابة دفع
  // حالياً Mock للعرض فقط

  async pay(booking: Booking, amount: number): Promise<{ success: boolean; transactionId: string }> {
    // تحقق من الحجز
    if (!booking) throw new NotFoundException('Booking not found');

    // Mock عملية الدفع
    const transactionId = 'txn_' + new Date().getTime();
    return { success: true, transactionId };
  }
}
