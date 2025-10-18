import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  NotFoundException,
  ParseIntPipe,
  BadRequestException,
} from '@nestjs/common';
import { RoomsService } from './rooms.service';
import { Room } from './room.entity';

@Controller('rooms')
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  @Get()
  findAll(): Promise<Room[]> {
    return this.roomsService.findAll();
  }

  @Post()
  async create(@Body() data: Partial<Room>): Promise<Room> {
    // تحقق باستخدام أسماء الحقول الصحيحة كما في entity
    if (!data.hotelName || data.price == null) {
      throw new BadRequestException('hotelName and price are required');
    }
    return this.roomsService.create(data);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Room> {
    const room = await this.roomsService.findOne(id);
    if (!room) throw new NotFoundException(`Room with ID ${id} not found`);
    return room;
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<Room>,
  ): Promise<Room> {
    const updated = await this.roomsService.update(id, data);
    if (!updated) throw new NotFoundException(`Room with ID ${id} not found`);
    return updated;
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    const res = await this.roomsService.delete(id);
    if (res.affected === 0) throw new NotFoundException(`Room with ID ${id} not found`);
    return { message: `Room with ID ${id} deleted successfully` };
  }
}
