import { apiRequest } from '../lib/api';
import { Reservation } from '../types/reservation';

export interface CreateReservationPayload {
  restaurantId: number;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  date: string;
  heure: string;
  nombrePersonnes: number;
  message?: string;
}

export const reservationsService = {
  create: (payload: CreateReservationPayload) =>
    apiRequest<Reservation>('/reservations', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getByEmail: (email: string) =>
    apiRequest<Reservation[]>(`/reservations/public?email=${encodeURIComponent(email)}`),
};
