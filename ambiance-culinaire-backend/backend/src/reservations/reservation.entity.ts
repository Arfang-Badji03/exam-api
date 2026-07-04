import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn,} from 'typeorm';
import { Restaurant } from '../restaurants/restaurant.entity';
import { User } from '../users/user.entity';


  // Énumération des différents statuts possibles pour une réservation.

export enum StatutReservation {
  EN_ATTENTE = 'en_attente',
  CONFIRMEE = 'confirmee',
  ANNULEE = 'annulee',
}

 // Entité de la table 'reservations' dans la base de données.
 
@Entity('reservations')
export class Reservation {
  
 // Identifiant unique de la réservation, généré automatiquement sous format UUID.
   
  @PrimaryGeneratedColumn('uuid')
  id: string;

   // Clé étrangère pointant vers le restaurant concerné.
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