import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsOptional, IsString } from 'class-validator';
import { StatutReservation } from '../reservation.entity';

export class QueryReservationsDto {
  @ApiPropertyOptional({ enum: StatutReservation })
  @IsOptional()
  @IsEnum(StatutReservation)
  statut?: StatutReservation;

  @ApiPropertyOptional({ example: 'aminata@exemple.sn' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ example: 'Teranga' })
  @IsOptional()
  @IsString()
  search?: string;
}
