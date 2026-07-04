"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservationsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const role_enum_1 = require("../common/enums/role.enum");
const restaurants_service_1 = require("../restaurants/restaurants.service");
const mail_service_1 = require("../mail/mail.service");
const reservation_entity_1 = require("./reservation.entity");
let ReservationsService = class ReservationsService {
    constructor(reservationsRepository, restaurantsService, mailService) {
        this.reservationsRepository = reservationsRepository;
        this.restaurantsService = restaurantsService;
        this.mailService = mailService;
    }
    async create(dto, user) {
        const restaurant = await this.restaurantsService.findOne(dto.restaurantId);
        if (!restaurant.disponible) {
            throw new common_1.BadRequestException('Ce restaurant est actuellement indisponible à la réservation');
        }
        const reservation = this.reservationsRepository.create({
            ...dto,
            restaurantNom: restaurant.nom,
            userId: user?.id,
            statut: reservation_entity_1.StatutReservation.EN_ATTENTE,
        });
        const saved = await this.reservationsRepository.save(reservation);
        void this.mailService.sendReservationConfirmation(saved).catch(() => null);
        return saved;
    }
    async findPublicByEmail(email) {
        return this.reservationsRepository.find({
            where: { email },
            order: { dateCreation: 'DESC' },
        });
    }
    async findMine(user) {
        return this.reservationsRepository.find({
            where: [{ userId: user.id }, { email: user.email }],
            order: { dateCreation: 'DESC' },
        });
    }
    async findAll(query) {
        const qb = this.reservationsRepository.createQueryBuilder('reservation');
        if (query.statut) {
            qb.andWhere('reservation.statut = :statut', { statut: query.statut });
        }
        if (query.email) {
            qb.andWhere('reservation.email = :email', { email: query.email });
        }
        if (query.search) {
            qb.andWhere('(LOWER(reservation.restaurantNom) LIKE :search OR LOWER(reservation.nom) LIKE :search OR LOWER(reservation.prenom) LIKE :search)', { search: `%${query.search.toLowerCase()}%` });
        }
        qb.orderBy('reservation.dateCreation', 'DESC');
        return qb.getMany();
    }
    async findOne(id) {
        const reservation = await this.reservationsRepository.findOne({ where: { id } });
        if (!reservation) {
            throw new common_1.NotFoundException('Réservation introuvable');
        }
        return reservation;
    }
    async findOneForUser(id, user) {
        const reservation = await this.findOne(id);
        const isPrivileged = [role_enum_1.Role.ADMIN, role_enum_1.Role.MANAGER].includes(user.role);
        const isOwner = reservation.userId === user.id || reservation.email === user.email;
        if (!isPrivileged && !isOwner) {
            throw new common_1.ForbiddenException('Accès refusé à cette réservation');
        }
        return reservation;
    }
    async updateStatus(id, dto) {
        const reservation = await this.findOne(id);
        reservation.statut = dto.statut;
        return this.reservationsRepository.save(reservation);
    }
    async remove(id, user) {
        const reservation = await this.findOne(id);
        const isPrivileged = [role_enum_1.Role.ADMIN, role_enum_1.Role.MANAGER].includes(user.role);
        const isOwner = reservation.userId === user.id || reservation.email === user.email;
        if (!isPrivileged && !isOwner) {
            throw new common_1.ForbiddenException('Vous ne pouvez pas supprimer cette réservation');
        }
        await this.reservationsRepository.remove(reservation);
        return { message: 'Réservation supprimée avec succès' };
    }
};
exports.ReservationsService = ReservationsService;
exports.ReservationsService = ReservationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(reservation_entity_1.Reservation)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        restaurants_service_1.RestaurantsService,
        mail_service_1.MailService])
], ReservationsService);
//# sourceMappingURL=reservations.service.js.map