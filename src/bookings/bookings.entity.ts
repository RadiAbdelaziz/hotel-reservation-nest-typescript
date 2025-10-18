import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../modules/users/user.entity';
import { Property } from '../properties/property.entity';

@Entity()
export class Booking {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.bookings, { eager: true, onDelete: 'CASCADE' })
  customer: User;

  @ManyToOne(() => Property, (property) => property.bookings, { eager: true, onDelete: 'CASCADE' })
  property: Property;

  @Column({ type: 'timestamp' })
  startDate: Date;

  @Column({ type: 'timestamp' })
  endDate: Date;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  totalPrice?: number;

  @Column({
    type: 'enum',
    enum: ['pending', 'confirmed', 'cancelled', 'accepted', 'rejected'],
    default: 'pending',
  })
  status: 'pending' | 'confirmed' | 'cancelled' | 'accepted' | 'rejected';

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
