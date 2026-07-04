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
exports.RestaurantsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const restaurant_entity_1 = require("./restaurant.entity");
let RestaurantsService = class RestaurantsService {
    constructor(restaurantsRepository) {
        this.restaurantsRepository = restaurantsRepository;
    }
    async findAll(query) {
        const qb = this.restaurantsRepository.createQueryBuilder('restaurant');
        if (query.recherche) {
            qb.andWhere('(LOWER(restaurant.nom) LIKE :search OR LOWER(restaurant.quartier) LIKE :search OR LOWER(restaurant.cuisine) LIKE :search)', { search: `%${query.recherche.toLowerCase()}%` });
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
    async findFeatured(limit = 3) {
        return this.restaurantsRepository.find({
            where: { disponible: true },
            order: { note: 'DESC', nbAvis: 'DESC' },
            take: limit,
        });
    }
    async findOne(id) {
        const restaurant = await this.restaurantsRepository.findOne({ where: { id } });
        if (!restaurant) {
            throw new common_1.NotFoundException('Restaurant introuvable');
        }
        return restaurant;
    }
    async create(dto) {
        const restaurant = this.restaurantsRepository.create(dto);
        return this.restaurantsRepository.save(restaurant);
    }
    async update(id, dto) {
        const restaurant = await this.findOne(id);
        Object.assign(restaurant, dto);
        return this.restaurantsRepository.save(restaurant);
    }
    async remove(id) {
        const restaurant = await this.findOne(id);
        await this.restaurantsRepository.remove(restaurant);
        return { message: 'Restaurant supprimé avec succès' };
    }
};
exports.RestaurantsService = RestaurantsService;
exports.RestaurantsService = RestaurantsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(restaurant_entity_1.Restaurant)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], RestaurantsService);
//# sourceMappingURL=restaurants.service.js.map