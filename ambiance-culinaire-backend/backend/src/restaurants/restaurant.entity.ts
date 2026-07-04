import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Reservation } from '../reservations/reservation.entity';

// Déclare cette classe comme une entité TypeORM associée à la table "restaurants"
@Entity('restaurants')
export class Restaurant {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nom: string;

  @Column()
  cuisine: string;

  @Column()
  quartier: string;

  @Column()
  adresse: string;

  @Column()
  telephone: string;

  @Column()
  email: string;

  @Column('int')
  capacite: number;

  @Column('float')
  note: number;

  @Column('int')
  nbAvis: number;
 
  @Column('int')
  prixMoyen: number;

  @Column()
  imageUrl: string;

  @Column('text')
  description: string;

  @Column('simple-json')
  horaires: {
    ouverture: string;
    fermeture: string;
  };

  @Column('simple-json')
  tags: string[];

  @Column({ default: true })
  disponible: boolean;

  @Column('simple-json')
  specialites: string[];

  @OneToMany(() => Reservation, (reservation) => reservation.restaurant)
  reservations: Reservation[];

  @CreateDateColumn()
  createdAt: Date;

  // Date de la dernière mise à jour (mise à jour automatiquement)
  @UpdateDateColumn()
  updatedAt: Date;
}