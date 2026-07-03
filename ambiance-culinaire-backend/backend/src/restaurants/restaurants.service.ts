import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { QueryRestaurantsDto } from './dto/query-restaurants.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import { Restaurant } from './restaurant.entity';

@Injectable()
export class RestaurantsService {
  constructor(
    @InjectRepository(Restaurant)
    private readonly restaurantsRepository: Repository<Restaurant>,
  ) {}

  async findAll(query: QueryRestaurantsDto): Promise<Restaurant[]> {
    const qb = this.restaurantsRepository.createQueryBuilder('restaurant');

    if (query.recherche) {
      qb.andWhere(
        '(LOWER(restaurant.nom) LIKE :search OR LOWER(restaurant.quartier) LIKE :search OR LOWER(restaurant.cuisine) LIKE :search)',
        { search: `%${query.recherche.toLowerCase()}%` },
      );
    }

    if (query.cuisine) {
      qb.andWhere('restaurant.cuisine = :cuisine', { cuisine: query.cuisine });
    }

    if (query.quartier) {
      qb.andWhere('restaurant.quartier = :quartier', { quartier: query.quartier });
    }

    if (typeof query.disponible === 'boolean') {
      qb.andWhere('restaurant.disponible = :disponible', { disponible: query.disponible });
    }

    switch (query.tri) {
      case 'prix_asc':
        qb.orderBy('restaurant.prixMoyen', 'ASC');
        break;
      case 'prix_desc':
        qb.orderBy('restaurant.prixMoyen', 'DESC');
        break;
      case 'nom':
        qb.orderBy('restaurant.nom', 'ASC');
        break;
      case 'note':
      default:
        qb.orderBy('restaurant.note', 'DESC').addOrderBy('restaurant.nbAvis', 'DESC');
        break;
    }

    if (query.limit) {
      qb.take(query.limit);
    }

    return qb.getMany();
  }

  async findFeatured(limit = 3): Promise<Restaurant[]> {
    return this.restaurantsRepository.find({
      where: { disponible: true },
      order: { note: 'DESC', nbAvis: 'DESC' },
      take: limit,
    });
  }

  async findOne(id: number): Promise<Restaurant> {
    const restaurant = await this.restaurantsRepository.findOne({ where: { id } });
    if (!restaurant) {
      throw new NotFoundException('Restaurant introuvable');
    }
    return restaurant;
  }

  async create(dto: CreateRestaurantDto): Promise<Restaurant> {
    const restaurant = this.restaurantsRepository.create(dto);
    return this.restaurantsRepository.save(restaurant);
  }

  async update(id: number, dto: UpdateRestaurantDto): Promise<Restaurant> {
    const restaurant = await this.findOne(id);
    Object.assign(restaurant, dto);
    return this.restaurantsRepository.save(restaurant);
  }

  async remove(id: number): Promise<{ message: string }> {
    const restaurant = await this.findOne(id);
    await this.restaurantsRepository.remove(restaurant);
    return { message: 'Restaurant supprimé avec succès' };
  }
}
