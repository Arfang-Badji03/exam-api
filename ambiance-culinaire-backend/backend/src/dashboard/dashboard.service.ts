import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { firstValueFrom } from 'rxjs';
import { Repository } from 'typeorm';
import { Reservation, StatutReservation } from '../reservations/reservation.entity';
import { Restaurant } from '../restaurants/restaurant.entity';

@Injectable()
export class DashboardService {
  constructor(
    private readonly httpService: HttpService,
    @InjectRepository(Restaurant)
    private readonly restaurantsRepository: Repository<Restaurant>,
    @InjectRepository(Reservation)
    private readonly reservationsRepository: Repository<Reservation>,
  ) {}

  async getStats() {
    const [restaurants, reservations, pending, available] = await Promise.all([
      this.restaurantsRepository.count(),
      this.reservationsRepository.count(),
      this.reservationsRepository.count({ where: { statut: StatutReservation.EN_ATTENTE } }),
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
    const { data } = await firstValueFrom(this.httpService.get(url));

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
}
