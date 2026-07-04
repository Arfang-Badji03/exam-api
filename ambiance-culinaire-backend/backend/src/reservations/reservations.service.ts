import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from '../common/enums/role.enum';
import { RestaurantsService } from '../restaurants/restaurants.service';
import { MailService } from '../mail/mail.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { QueryReservationsDto } from './dto/query-reservations.dto';
import { UpdateReservationStatusDto } from './dto/update-reservation-status.dto';
import { Reservation, StatutReservation } from './reservation.entity';

// Interface représentant un utilisateur authentifié, utilisée pour vérifier les autorisations d'accès aux réservations.
interface AuthenticatedUser {
  id: string;
  role: Role;
  email: string;
}

// Service de gestion des réservations, incluant la création, la récupération, la mise à jour et la suppression des réservations.
@Injectable()
export class ReservationsService {
  constructor(
    @InjectRepository(Reservation)
    private readonly reservationsRepository: Repository<Reservation>,
    private readonly restaurantsService: RestaurantsService,
    private readonly mailService: MailService,
  ) {}

  // Crée une nouvelle réservation pour un restaurant donné, en vérifiant la disponibilité du restaurant et en envoyant un email de confirmation.
  async create(dto: CreateReservationDto, user?: Partial<AuthenticatedUser>) {
    const restaurant = await this.restaurantsService.findOne(dto.restaurantId);

    if (!restaurant.disponible) {
      throw new BadRequestException('Ce restaurant est actuellement indisponible à la réservation');
    }

    const reservation = this.reservationsRepository.create({
      ...dto,
      restaurantNom: restaurant.nom,
      userId: user?.id,
      statut: StatutReservation.EN_ATTENTE,
    });

    const saved = await this.reservationsRepository.save(reservation);

    // Envoi des emails de confirmation (sans bloquer la réponse)
    void this.mailService.sendReservationConfirmation(saved).catch(() => null);

    return saved;
  }

  // Récupère toutes les réservations associées à une adresse email publique, triées par date de création décroissante.
  async findPublicByEmail(email: string): Promise<Reservation[]> {
    return this.reservationsRepository.find({
      where: { email },
      order: { dateCreation: 'DESC' },
    });
  }
  // Récupère toutes les réservations associées à un utilisateur authentifié, triées par date de création décroissante.
  async findMine(user: AuthenticatedUser): Promise<Reservation[]> {
    return this.reservationsRepository.find({
      where: [{ userId: user.id }, { email: user.email }],
      order: { dateCreation: 'DESC' },
    });
  }

  // Récupère toutes les réservations, avec la possibilité de filtrer par statut, email ou recherche textuelle sur le nom du restaurant ou du client.
  async findAll(query: QueryReservationsDto): Promise<Reservation[]> {
    const qb = this.reservationsRepository.createQueryBuilder('reservation');

    if (query.statut) {
      qb.andWhere('reservation.statut = :statut', { statut: query.statut });
    }

    if (query.email) {
      qb.andWhere('reservation.email = :email', { email: query.email });
    }

    if (query.search) {
      qb.andWhere(
        '(LOWER(reservation.restaurantNom) LIKE :search OR LOWER(reservation.nom) LIKE :search OR LOWER(reservation.prenom) LIKE :search)',
        { search: `%${query.search.toLowerCase()}%` },
      );
    }

    qb.orderBy('reservation.dateCreation', 'DESC');
    return qb.getMany();
  }

  // Récupère une réservation spécifique par son identifiant unique. Si la réservation n'existe pas, une exception NotFoundException est levée.
  async findOne(id: string): Promise<Reservation> {
    const reservation = await this.reservationsRepository.findOne({ where: { id } });
    if (!reservation) {
      throw new NotFoundException('Réservation introuvable');
    }
    return reservation;
  }

  // Récupère une réservation spécifique par son identifiant unique, en vérifiant les autorisations de l'utilisateur.
  async findOneForUser(id: string, user: AuthenticatedUser): Promise<Reservation> {
    const reservation = await this.findOne(id);
    const isPrivileged = [Role.ADMIN, Role.MANAGER].includes(user.role);
    const isOwner = reservation.userId === user.id || reservation.email === user.email;

    if (!isPrivileged && !isOwner) {
      throw new ForbiddenException('Accès refusé à cette réservation');
    }

    return reservation;
  }

  // Met à jour le statut d'une réservation spécifique. Si la réservation n'existe pas, une exception NotFoundException est levée.
  async updateStatus(id: string, dto: UpdateReservationStatusDto): Promise<Reservation> {
    const reservation = await this.findOne(id);
    reservation.statut = dto.statut;
    return this.reservationsRepository.save(reservation);
  }

  // Supprime une réservation spécifique, en vérifiant les autorisations de l'utilisateur. Si la réservation n'existe pas, une exception NotFoundException est levée.
  async remove(id: string, user: AuthenticatedUser): Promise<{ message: string }> {
    const reservation = await this.findOne(id);
    const isPrivileged = [Role.ADMIN, Role.MANAGER].includes(user.role);
    const isOwner = reservation.userId === user.id || reservation.email === user.email;

    if (!isPrivileged && !isOwner) {
      throw new ForbiddenException('Vous ne pouvez pas supprimer cette réservation');
    }

    await this.reservationsRepository.remove(reservation);
    return { message: 'Réservation supprimée avec succès' };
  }
}
