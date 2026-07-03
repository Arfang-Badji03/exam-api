import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsObject,
  IsString,
  IsUrl,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';

class HorairesDto {
  @ApiProperty({ example: '12:00' })
  @IsString()
  ouverture: string;

  @ApiProperty({ example: '23:00' })
  @IsString()
  fermeture: string;
}

export class CreateRestaurantDto {
  @ApiProperty({ example: 'La Teranga' })
  @IsString()
  @IsNotEmpty()
  nom: string;

  @ApiProperty({ example: 'Sénégalaise Traditionnelle' })
  @IsString()
  cuisine: string;

  @ApiProperty({ example: 'Plateau' })
  @IsString()
  quartier: string;

  @ApiProperty({ example: '12 Rue Moussé Diop, Plateau, Dakar' })
  @IsString()
  adresse: string;

  @ApiProperty({ example: '+221338214567' })
  @IsString()
  telephone: string;

  @ApiProperty({ example: 'contact@lateranga.sn' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 80 })
  @IsInt()
  @Min(1)
  capacite: number;

  @ApiProperty({ example: 4.8 })
  @IsNumber({ maxDecimalPlaces: 1 })
  @Min(0)
  @Max(5)
  note: number;

  @ApiProperty({ example: 342 })
  @IsInt()
  @Min(0)
  nbAvis: number;

  @ApiProperty({ example: 8500 })
  @IsInt()
  @Min(0)
  prixMoyen: number;

  @ApiProperty({ example: 'https://example.com/restaurant.jpg' })
  @IsUrl()
  imageUrl: string;

  @ApiProperty({ example: 'Expérience authentique sénégalaise au cœur du Plateau.' })
  @IsString()
  description: string;

  @ApiProperty({ type: HorairesDto })
  @IsObject()
  @ValidateNested()
  @Type(() => HorairesDto)
  horaires: HorairesDto;

  @ApiProperty({ type: [String], example: ['Traditionnel', 'Familial'] })
  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  tags: string[];

  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  disponible: boolean;

  @ApiProperty({ type: [String], example: ['Thiéboudienne', 'Yassa'] })
  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  specialites: string[];
}
