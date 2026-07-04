import { Repository } from 'typeorm';
import { Role } from '../common/enums/role.enum';
import { RestaurantsService } from '../restaurants/restaurants.service';
import { MailService } from '../mail/mail.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { QueryReservationsDto } from './dto/query-reservations.dto';
import { UpdateReservationStatusDto } from './dto/update-reservation-status.dto';
import { Reservation } from './reservation.entity';
interface AuthenticatedUser {
    id: string;
    role: Role;
    email: string;
}
export declare class ReservationsService {
    private readonly reservationsRepository;
    private readonly restaurantsService;
    private readonly mailService;
    constructor(reservationsRepository: Repository<Reservation>, restaurantsService: RestaurantsService, mailService: MailService);
    create(dto: CreateReservationDto, user?: Partial<AuthenticatedUser>): Promise<Reservation>;
    findPublicByEmail(email: string): Promise<Reservation[]>;
    findMine(user: AuthenticatedUser): Promise<Reservation[]>;
    findAll(query: QueryReservationsDto): Promise<Reservation[]>;
    findOne(id: string): Promise<Reservation>;
    findOneForUser(id: string, user: AuthenticatedUser): Promise<Reservation>;
    updateStatus(id: string, dto: UpdateReservationStatusDto): Promise<Reservation>;
    remove(id: string, user: AuthenticatedUser): Promise<{
        message: string;
    }>;
}
export {};
