import { apiRequest } from '../lib/api';
import { Restaurant } from '../types/restaurant';

export const restaurantsService = {
  getAll: (params?: Record<string, string | number | boolean | undefined>) => {
    const search = new URLSearchParams();

    Object.entries(params ?? {}).forEach(([key, value]) => {
      if (value !== undefined && value !== '' && value !== false) {
        search.set(key, String(value));
      }
    });

    const query = search.toString();
    return apiRequest<Restaurant[]>(`/restaurants${query ? `?${query}` : ''}`);
  },
  getFeatured: () => apiRequest<Restaurant[]>('/restaurants/featured'),
};
