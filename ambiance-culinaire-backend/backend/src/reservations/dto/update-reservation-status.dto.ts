import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
import { StatutReservation } from '../reservation.entity';

export class UpdateReservationStatusDto {
  @ApiProperty({ enum: StatutReservation, example: StatutReservation.CONFIRMEE })
  @IsEnum(StatutReservation)
  statut: StatutReservation;
}
