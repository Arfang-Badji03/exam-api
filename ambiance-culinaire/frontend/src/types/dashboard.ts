import { Restaurant } from './restaurant';

export interface DashboardStats {
  restaurants: number;
  reservations: number;
  pendingReservations: number;
  availableRestaurants: number;
  topRestaurant: Restaurant | null;
}

export interface WeatherData {
  city: string;
  country: string;
  source: string;
  current: {
    temperature: number;
    feelsLike: number;
    windSpeed: number;
    weatherCode: number;
    unit: string;
  };
  forecast: {
    max: number;
    min: number;
    unit: string;
  };
}
