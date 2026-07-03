export enum StatutReservation {
  EN_ATTENTE = 'en_attente',
  CONFIRMEE = 'confirmee',
  ANNULEE = 'annulee',
}

export interface Reservation {
  id: string;
  restaurantId: number;
  userId?: string;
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
  dateCreation: string;
  dateMaj: string;
}
