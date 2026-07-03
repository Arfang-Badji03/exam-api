import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsBoolean, IsIn, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export class QueryRestaurantsDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  recherche?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  cuisine?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  quartier?: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  disponible?: boolean;

  @ApiPropertyOptional({ enum: ['note', 'prix_asc', 'prix_desc', 'nom'], example: 'note' })
  @IsOptional()
  @IsIn(['note', 'prix_asc', 'prix_desc', 'nom'])
  tri?: 'note' | 'prix_asc' | 'prix_desc' | 'nom';

  @ApiPropertyOptional({ example: 6 })
  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number;
}
