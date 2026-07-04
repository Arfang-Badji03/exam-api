import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { QueryRestaurantsDto } from './dto/query-restaurants.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import { RestaurantsService } from './restaurants.service';
export declare class RestaurantsController {
    private readonly restaurantsService;
    constructor(restaurantsService: RestaurantsService);
    findAll(query: QueryRestaurantsDto): Promise<import("./restaurant.entity").Restaurant[]>;
    findFeatured(): Promise<import("./restaurant.entity").Restaurant[]>;
    findOne(id: number): Promise<import("./restaurant.entity").Restaurant>;
    create(dto: CreateRestaurantDto): Promise<import("./restaurant.entity").Restaurant>;
    update(id: number, dto: UpdateRestaurantDto): Promise<import("./restaurant.entity").Restaurant>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
