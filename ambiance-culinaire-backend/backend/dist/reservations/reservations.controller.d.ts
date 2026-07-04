import { CreateReservationDto } from './dto/create-reservation.dto';
import { QueryReservationsDto } from './dto/query-reservations.dto';
import { UpdateReservationStatusDto } from './dto/update-reservation-status.dto';
import { ReservationsService } from './reservations.service';
export declare class ReservationsController {
    private readonly reservationsService;
    constructor(reservationsService: ReservationsService);
    create(dto: CreateReservationDto): Promise<import("./reservation.entity").Reservation>;
    findPublicByEmail(email: string): Promise<import("./reservation.entity").Reservation[]>;
    findMine(user: any): Promise<import("./reservation.entity").Reservation[]>;
    findAll(query: QueryReservationsDto): Promise<import("./reservation.entity").Reservation[]>;
    findOne(id: string, user: any): Promise<import("./reservation.entity").Reservation>;
    updateStatus(id: string, dto: UpdateReservationStatusDto): Promise<import("./reservation.entity").Reservation>;
    remove(id: string, user: any): Promise<{
        message: string;
    }>;
}
