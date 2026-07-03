import { apiRequest } from '../lib/api';
import { DashboardStats, WeatherData } from '../types/dashboard';

export const dashboardService = {
  getStats: () => apiRequest<DashboardStats>('/dashboard/stats'),
  getWeather: () => apiRequest<WeatherData>('/dashboard/weather'),
};
