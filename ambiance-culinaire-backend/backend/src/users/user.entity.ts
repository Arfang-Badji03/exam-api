import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Reservation } from '../reservations/reservation.entity';
import { Role } from '../common/enums/role.enum';

// Déclare cette classe comme une entité TypeORM associée à la table "users"
@Entity('users')
export class User {

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column()
  prenom: string;

  @Column()
  nom: string;

  @Column({ nullable: true })
  telephone?: string;

  @Column({
    type: 'varchar',
    default: Role.CLIENT,
  })
  role: Role;

  @Column({ default: true })
  isActive: boolean;

  @OneToMany(() => Reservation, (reservation) => reservation.user)
  reservations: Reservation[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}