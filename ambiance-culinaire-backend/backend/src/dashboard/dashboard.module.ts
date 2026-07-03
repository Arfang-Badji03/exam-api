import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Reservation } from '../reservations/reservation.entity';
import { Restaurant } from '../restaurants/restaurant.entity';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';

@Module({
  imports: [HttpModule, TypeOrmModule.forFeature([Restaurant, Reservation])],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
