import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString, Matches, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'client@ambianceculinaire.sn' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Client123!' })
  @IsString()
  @MinLength(8)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/, {
    message: 'Le mot de passe doit contenir majuscule, minuscule, chiffre et caractère spécial',
  })
  password: string;

  @ApiProperty({ example: 'Aminata' })
  @IsString()
  prenom: string;

  @ApiProperty({ example: 'Diallo' })
  @IsString()
  nom: string;

  @ApiProperty({ example: '+221771234567', required: false })
  @IsOptional()
  @IsString()
  telephone?: string;
}
