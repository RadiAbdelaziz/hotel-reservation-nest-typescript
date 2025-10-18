import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Property } from './property.entity';
import { CreatePropertyDto } from './dto/create-property.dto';
import { User } from '../modules/users/user.entity';

@Injectable()
export class PropertiesService {
  constructor(
    @InjectRepository(Property)
    private propertiesRepository: Repository<Property>,
  ) {}

  create(createPropertyDto: CreatePropertyDto, owner: User): Promise<Property> {
    const property = this.propertiesRepository.create({
      ...createPropertyDto,
      owner,
    });
    return this.propertiesRepository.save(property);
  }

  findAll(): Promise<Property[]> {
    return this.propertiesRepository.find({ relations: ['owner'] });
  }

  async findOne(id: number): Promise<Property> {
    const property = await this.propertiesRepository.findOne({
      where: { id },
      relations: ['owner'],
    });

    if (!property) {
      throw new NotFoundException('Property not found');
    }

    return property;
  }

  async remove(id: number): Promise<void> {
    const property = await this.findOne(id);
    await this.propertiesRepository.remove(property);
  }
}
