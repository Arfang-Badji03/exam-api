import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsInt, IsOptional, IsString, Matches, Max, Min } from 'class-validator';

export class CreateReservationDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  restaurantId: number;

  @ApiProperty({ example: 'Diallo' })
  @IsString()
  nom: string;

  @ApiProperty({ example: 'Aminata' })
  @IsString()
  prenom: string;

  @ApiProperty({ example: 'aminata@exemple.sn' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '+221771234567' })
  @IsString()
  @Matches(/^[+\d\s]{8,}$/)
  telephone: string;

  @ApiProperty({ example: '2026-07-15' })
  @IsString()
  date: string;

  @ApiProperty({ example: '20:00' })
  @IsString()
  heure: string;

  @ApiProperty({ example: 4 })
  @IsInt()
  @Min(1)
  @Max(20)
  nombrePersonnes: number;

  @ApiPropertyOptional({ example: 'Anniversaire' })
  @IsOptional()
  @IsString()
  message?: string;
}
