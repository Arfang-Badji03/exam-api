import { Reservation } from '../reservations/reservation.entity';
import { Role } from '../common/enums/role.enum';
export declare class User {
    id: string;
    email: string;
    password: string;
    prenom: string;
    nom: string;
    telephone?: string;
    role: Role;
    isActive: boolean;
    reservations: Reservation[];
    createdAt: Date;
    updatedAt: Date;
}
