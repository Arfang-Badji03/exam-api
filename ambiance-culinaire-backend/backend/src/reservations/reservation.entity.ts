import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Restaurant } from '../restaurants/restaurant.entity';
import { User } from '../users/user.entity';

export enum StatutReservation {
  EN_ATTENTE = 'en_attente',
  CONFIRMEE = 'confirmee',
  ANNULEE = 'annulee',
}

@Entity('reservations')
export class Reservation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('int')
  restaurantId: number;

  @ManyToOne(() => Restaurant, (restaurant) => restaurant.reservations, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'restaurantId' })
  restaurant: Restaurant;

  @Column({ nullable: true })
  userId?: string;

  @ManyToOne(() => User, (user) => user.reservations, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'userId' })
  user?: User;

  @Column()
  restaurantNom: string;

  @Column()
  nom: string;

  @Column()
  prenom: string;

  @Column()
  email: string;

  @Column()
  telephone: string;

  @Column()
  date: string;

  @Column()
  heure: string;

  @Column('int')
  nombrePersonnes: number;

  @Column({ type: 'text', nullable: true })
  message?: string;

  @Column({ type: 'varchar', default: StatutReservation.EN_ATTENTE })
  statut: StatutReservation;

  @CreateDateColumn()
  dateCreation: Date;

  @UpdateDateColumn()
  dateMaj: Date;
}
