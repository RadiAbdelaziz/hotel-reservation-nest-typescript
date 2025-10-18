import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../shared/jwt-auth.guard';
import { BookingsService } from '../bookings/bookings.service';

@Controller('payments')
export class PaymentsController {
  constructor(
    private readonly paymentsService: PaymentsService,
    private readonly bookingsService: BookingsService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post('pay')
  async pay(@Body() body: { bookingId: number }, @Req() req) {
    const booking = await this.bookingsService.findOne(body.bookingId);
    return this.paymentsService.pay(booking, booking.totalPrice);
  }
}
