import { Repository } from 'typeorm';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { QueryRestaurantsDto } from './dto/query-restaurants.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import { Restaurant } from './restaurant.entity';
export declare class RestaurantsService {
    private readonly restaurantsRepository;
    constructor(restaurantsRepository: Repository<Restaurant>);
    findAll(query: QueryRestaurantsDto): Promise<Restaurant[]>;
    findFeatured(limit?: number): Promise<Restaurant[]>;
    findOne(id: number): Promise<Restaurant>;
    create(dto: CreateRestaurantDto): Promise<Restaurant>;
    update(id: number, dto: UpdateRestaurantDto): Promise<Restaurant>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
