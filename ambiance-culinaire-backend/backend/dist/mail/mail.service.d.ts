import { ConfigService } from '@nestjs/config';
import { Reservation } from '../reservations/reservation.entity';
export declare class MailService {
    private readonly configService;
    private readonly logger;
    private transporter;
    constructor(configService: ConfigService);
    sendReservationConfirmation(reservation: Reservation): Promise<void>;
}
