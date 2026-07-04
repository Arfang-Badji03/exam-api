import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiQuery, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { QueryReservationsDto } from './dto/query-reservations.dto';
import { UpdateReservationStatusDto } from './dto/update-reservation-status.dto';
import { ReservationsService } from './reservations.service';

// Contrôleur pour gérer les routes liées aux réservations, incluant la création, la récupération, la mise à jour et la suppression des réservations.
@ApiTags('Reservations')
@Controller('reservations')
export class ReservationsController {
  constructor(private readonly reservationsService: ReservationsService) {}

  // Crée une nouvelle réservation pour un restaurant donné, en utilisant les données fournies dans le corps de la requête.
  @Post()
  create(@Body() dto: CreateReservationDto) {
    return this.reservationsService.create(dto);
  }

  // Récupère toutes les réservations associées à une adresse email publique, triées par date de création décroissante.
  @Get('public')
  @ApiQuery({ name: 'email', required: true })
  findPublicByEmail(@Query('email') email: string) {
    return this.reservationsService.findPublicByEmail(email);
  }

  // Récupère toutes les réservations associées à un utilisateur authentifié, triées par date de création décroissante.
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('me')
  findMine(@CurrentUser() user: any) {
    return this.reservationsService.findMine(user);
  }

  // Récupère toutes les réservations, avec la possibilité de filtrer par statut, email ou recherche textuelle sur le nom du restaurant ou du client.
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.MANAGER)
  @Get()
  findAll(@Query() query: QueryReservationsDto) {
    return this.reservationsService.findAll(query);
  }

  // Récupère une réservation spécifique par son identifiant unique, en vérifiant les autorisations de l'utilisateur.
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser() user: any) {
    return this.reservationsService.findOneForUser(id, user);
  }

// Met à jour le statut d'une réservation spécifique. Seuls les utilisateurs avec les rôles ADMIN ou MANAGER peuvent effectuer cette action.
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.MANAGER)
  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() dto: UpdateReservationStatusDto) {
    return this.reservationsService.updateStatus(id, dto);
  }

  // Supprime une réservation spécifique, en vérifiant les autorisations de l'utilisateur. Seuls les utilisateurs avec les rôles ADMIN ou MANAGER peuvent effectuer cette action.
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser() user: any) {
    return this.reservationsService.remove(id, user);
  }
}
