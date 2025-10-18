import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../modules/users/user.entity';
import { Booking } from '../bookings/bookings.entity';

@Entity()
export class Property {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  location: string;

  @Column('decimal', { precision: 10, scale: 2 })
  pricePerNight: number;

  @ManyToOne(() => User, (user) => user.properties, { onDelete: 'CASCADE' })
  merchant: User;

  @OneToMany(() => Booking, (booking) => booking.property)
  bookings: Booking[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
