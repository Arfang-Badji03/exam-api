"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardService = void 0;
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const rxjs_1 = require("rxjs");
const typeorm_2 = require("typeorm");
const reservation_entity_1 = require("../reservations/reservation.entity");
const restaurant_entity_1 = require("../restaurants/restaurant.entity");
let DashboardService = class DashboardService {
    constructor(httpService, restaurantsRepository, reservationsRepository) {
        this.httpService = httpService;
        this.restaurantsRepository = restaurantsRepository;
        this.reservationsRepository = reservationsRepository;
    }
    async getStats() {
        const [restaurants, reservations, pending, available] = await Promise.all([
            this.restaurantsRepository.count(),
            this.reservationsRepository.count(),
            this.reservationsRepository.count({ where: { statut: reservation_entity_1.StatutReservation.EN_ATTENTE } }),
            this.restaurantsRepository.count({ where: { disponible: true } }),
        ]);
        const topRestaurant = await this.restaurantsRepository.find({
            order: { note: 'DESC', nbAvis: 'DESC' },
            take: 1,
        });
        return {
            restaurants,
            reservations,
            pendingReservations: pending,
            availableRestaurants: available,
            topRestaurant: topRestaurant[0] ?? null,
        };
    }
    async getWeather() {
        const url = 'https://api.open-meteo.com/v1/forecast?latitude=14.7167&longitude=-17.4677&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=Africa%2FDakar&forecast_days=1';
        const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.get(url));
        return {
            city: 'Dakar',
            country: 'Sénégal',
            source: 'Open-Meteo',
            current: {
                temperature: data.current?.temperature_2m,
                feelsLike: data.current?.apparent_temperature,
                windSpeed: data.current?.wind_speed_10m,
                weatherCode: data.current?.weather_code,
                unit: '°C',
            },
            forecast: {
                max: data.daily?.temperature_2m_max?.[0] ?? null,
                min: data.daily?.temperature_2m_min?.[0] ?? null,
                unit: '°C',
            },
        };
    }
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, typeorm_1.InjectRepository)(restaurant_entity_1.Restaurant)),
    __param(2, (0, typeorm_1.InjectRepository)(reservation_entity_1.Reservation)),
    __metadata("design:paramtypes", [axios_1.HttpService,
        typeorm_2.Repository,
        typeorm_2.Repository])
], DashboardService);
//# sourceMappingURL=dashboard.service.js.map