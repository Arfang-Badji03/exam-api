import { HttpService } from '@nestjs/axios';
import { Repository } from 'typeorm';
import { Reservation } from '../reservations/reservation.entity';
import { Restaurant } from '../restaurants/restaurant.entity';
export declare class DashboardService {
    private readonly httpService;
    private readonly restaurantsRepository;
    private readonly reservationsRepository;
    constructor(httpService: HttpService, restaurantsRepository: Repository<Restaurant>, reservationsRepository: Repository<Reservation>);
    getStats(): Promise<{
        restaurants: number;
        reservations: number;
        pendingReservations: number;
        availableRestaurants: number;
        topRestaurant: Restaurant;
    }>;
    getWeather(): Promise<{
        city: string;
        country: string;
        source: string;
        current: {
            temperature: any;
            feelsLike: any;
            windSpeed: any;
            weatherCode: any;
            unit: string;
        };
        forecast: {
            max: any;
            min: any;
            unit: string;
        };
    }>;
}
