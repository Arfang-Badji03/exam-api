import { DashboardService } from './dashboard.service';
export declare class DashboardController {
    private readonly dashboardService;
    constructor(dashboardService: DashboardService);
    getStats(): Promise<{
        restaurants: number;
        reservations: number;
        pendingReservations: number;
        availableRestaurants: number;
        topRestaurant: import("../restaurants/restaurant.entity").Restaurant;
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
