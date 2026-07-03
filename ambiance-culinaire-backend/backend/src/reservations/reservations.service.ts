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

interface AuthenticatedUser {
  id: string;
  role: Role;
  email: string;
}

@Injectable()
export class ReservationsService {
  constructor(
    @InjectRepository(Reservation)
    private readonly reservationsRepository: Repository<Reservation>,
    private readonly restaurantsService: RestaurantsService,
    private readonly mailService: MailService,
  ) {}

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

  async findPublicByEmail(email: string): Promise<Reservation[]> {
    return this.reservationsRepository.find({
      where: { email },
      order: { dateCreation: 'DESC' },
    });
  }

  async findMine(user: AuthenticatedUser): Promise<Reservation[]> {
    return this.reservationsRepository.find({
      where: [{ userId: user.id }, { email: user.email }],
      order: { dateCreation: 'DESC' },
    });
  }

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

  async findOne(id: string): Promise<Reservation> {
    const reservation = await this.reservationsRepository.findOne({ where: { id } });
    if (!reservation) {
      throw new NotFoundException('Réservation introuvable');
    }
    return reservation;
  }

  async findOneForUser(id: string, user: AuthenticatedUser): Promise<Reservation> {
    const reservation = await this.findOne(id);
    const isPrivileged = [Role.ADMIN, Role.MANAGER].includes(user.role);
    const isOwner = reservation.userId === user.id || reservation.email === user.email;

    if (!isPrivileged && !isOwner) {
      throw new ForbiddenException('Accès refusé à cette réservation');
    }

    return reservation;
  }

  async updateStatus(id: string, dto: UpdateReservationStatusDto): Promise<Reservation> {
    const reservation = await this.findOne(id);
    reservation.statut = dto.statut;
    return this.reservationsRepository.save(reservation);
  }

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
