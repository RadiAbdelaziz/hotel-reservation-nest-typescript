import { Controller, Get, Post, Body, Param, Delete, Req, UseGuards } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { JwtAuthGuard } from '../shared/jwt-auth.guard';
import { RolesGuard } from '../shared/roles.guard';
import { Roles } from '../shared/roles.decorator';
import { PropertiesService } from '../properties/properties.service';

@Controller('bookings')
export class BookingsController {
  constructor(
    private readonly bookingsService: BookingsService,
    private readonly propertiesService: PropertiesService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Req() req, @Body() body: { propertyId: number; startDate: string; endDate: string }) {
    const property = await this.propertiesService.findOne(body.propertyId);
    const days = (new Date(body.endDate).getTime() - new Date(body.startDate).getTime()) / (1000 * 3600 * 24);
    const totalPrice = Number(property.pricePerNight) * days;
    return this.bookingsService.create(req.user, property, body.startDate, body.endDate, totalPrice);
  }

  @Get()
  findAll() {
    return this.bookingsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.bookingsService.findOne(+id);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.bookingsService.remove(+id);
  }
}
