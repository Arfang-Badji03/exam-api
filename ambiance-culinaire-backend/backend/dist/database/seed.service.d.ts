import { OnApplicationBootstrap } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Restaurant } from '../restaurants/restaurant.entity';
import { User } from '../users/user.entity';
export declare class SeedService implements OnApplicationBootstrap {
    private readonly usersRepository;
    private readonly restaurantsRepository;
    private readonly logger;
    constructor(usersRepository: Repository<User>, restaurantsRepository: Repository<Restaurant>);
    onApplicationBootstrap(): Promise<void>;
    private seedUsers;
    private seedRestaurants;
}
