import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Room {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  hotelName: string;

  @Column()
  roomNumber: string;

  @Column()
  type: string; // single, double, suite

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column()
  capacity: number;

  @Column()
  description: string;

  @Column()
  imageUrl: string;

  @Column({ default: true })
  isAvailable: boolean;
}
