import { Restaurant } from '../restaurants/restaurant.entity';
import { User } from '../users/user.entity';
export declare enum StatutReservation {
    EN_ATTENTE = "en_attente",
    CONFIRMEE = "confirmee",
    ANNULEE = "annulee"
}
export declare class Reservation {
    id: string;
    restaurantId: number;
    restaurant: Restaurant;
    userId?: string;
    user?: User;
    restaurantNom: string;
    nom: string;
    prenom: string;
    email: string;
    telephone: string;
    date: string;
    heure: string;
    nombrePersonnes: number;
    message?: string;
    statut: StatutReservation;
    dateCreation: Date;
    dateMaj: Date;
}
