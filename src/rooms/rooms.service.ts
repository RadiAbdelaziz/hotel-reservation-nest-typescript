import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Room } from './room.entity';

@Injectable()
export class RoomsService {
  constructor(
    @InjectRepository(Room)
    private readonly roomRepo: Repository<Room>,
  ) {}

  findAll() {
    return this.roomRepo.find();
  }

  create(data: Partial<Room>) {
    const room = this.roomRepo.create(data);
    return this.roomRepo.save(room);
  }

  findOne(id: number) {
    return this.roomRepo.findOneBy({ id });
  }

  async update(id: number, data: Partial<Room>) {
    await this.roomRepo.update(id, data);
    return this.roomRepo.findOneBy({ id });
  }

  delete(id: number) {
    return this.roomRepo.delete(id);
  }
}
