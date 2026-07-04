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
var SeedService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const bcrypt = require("bcrypt");
const typeorm_2 = require("typeorm");
const role_enum_1 = require("../common/enums/role.enum");
const restaurant_entity_1 = require("../restaurants/restaurant.entity");
const user_entity_1 = require("../users/user.entity");
let SeedService = SeedService_1 = class SeedService {
    constructor(usersRepository, restaurantsRepository) {
        this.usersRepository = usersRepository;
        this.restaurantsRepository = restaurantsRepository;
        this.logger = new common_1.Logger(SeedService_1.name);
    }
    async onApplicationBootstrap() {
        await this.seedUsers();
        await this.seedRestaurants();
    }
    async seedUsers() {
        const count = await this.usersRepository.count();
        if (count > 0)
            return;
        const users = [
            { email: 'admin@ambianceculinaire.sn', password: 'Admin123!', prenom: 'Admin', nom: 'Principal', role: role_enum_1.Role.ADMIN },
            { email: 'manager@ambianceculinaire.sn', password: 'Manager123!', prenom: 'Manager', nom: 'Restaurant', role: role_enum_1.Role.MANAGER },
            { email: 'client@ambianceculinaire.sn', password: 'Client123!', prenom: 'Client', nom: 'Demo', role: role_enum_1.Role.CLIENT },
        ];
        const hashed = await Promise.all(users.map(async (user) => this.usersRepository.create({
            ...user,
            password: await bcrypt.hash(user.password, 10),
            telephone: '+221770000000',
        })));
        await this.usersRepository.save(hashed);
        this.logger.log('Utilisateurs de démonstration créés');
    }
    async seedRestaurants() {
        const count = await this.restaurantsRepository.count();
        if (count > 0)
            return;
        const restaurants = [
            {
                nom: 'La Teranga',
                cuisine: 'Sénégalaise Traditionnelle',
                quartier: 'Plateau',
                adresse: '12 Rue Moussé Diop, Plateau, Dakar',
                telephone: '+221338214567',
                email: 'contact@lateranga.sn',
                capacite: 80,
                note: 4.8,
                nbAvis: 342,
                prixMoyen: 8500,
                imageUrl: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/3c/12/37/caption.jpg?w=900&h=500&s=1',
                description: 'Vivez une expérience authentiquement sénégalaise au cœur du Plateau avec une cuisine locale raffinée.',
                horaires: { ouverture: '12:00', fermeture: '23:00' },
                tags: ['Traditionnel', 'Familial', 'Terrasse'],
                disponible: true,
                specialites: ['Thiéboudienne', 'Yassa Poulet', 'Mafé', 'Ceebu Yapp'],
            },
            {
                nom: "Le Baobab d'Or",
                cuisine: 'Gastronomique Afro-Fusion',
                quartier: 'Almadies',
                adresse: 'Route des Almadies, Villa 34, Dakar',
                telephone: '+221338201234',
                email: 'reservation@baobabdor.sn',
                capacite: 50,
                note: 4.9,
                nbAvis: 218,
                prixMoyen: 22000,
                imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=80',
                description: 'Une table gastronomique premium qui marie techniques françaises et créativité afro-fusion.',
                horaires: { ouverture: '19:00', fermeture: '00:00' },
                tags: ['Gastronomique', 'Vue Mer', 'Romantique', 'Premium'],
                disponible: true,
                specialites: ['Homard au beurre de baobab', 'Filet de capitaine glacé', 'Soufflé au bissap'],
            },
            {
                nom: 'Saveurs du Fleuve',
                cuisine: 'Poissons & Fruits de Mer',
                quartier: 'Yoff',
                adresse: 'Plage de Yoff, Dakar',
                telephone: '+221774567890',
                email: 'info@saveursdufleuve.sn',
                capacite: 120,
                note: 4.6,
                nbAvis: 495,
                prixMoyen: 12000,
                imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80',
                description: 'Poissons frais et fruits de mer dans une ambiance balnéaire et décontractée.',
                horaires: { ouverture: '11:00', fermeture: '22:30' },
                tags: ['Poisson Frais', 'Bord de Mer', 'Décontracté', 'Vue Océan'],
                disponible: true,
                specialites: ['Thiéboudienne Blanc', 'Brochettes de Capitaine', 'Crevettes grillées', 'Langouste'],
            },
            {
                nom: 'Dakar Gourmet',
                cuisine: 'Cuisine Afro-Française',
                quartier: 'Mermoz',
                adresse: 'Rue 10 × Rue 22, Mermoz, Dakar',
                telephone: '+221773456789',
                email: 'contact@dakargourmet.sn',
                capacite: 65,
                note: 4.7,
                nbAvis: 276,
                prixMoyen: 15000,
                imageUrl: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1200&q=80',
                description: 'Une cuisine de fusion élégante pour les amateurs d’expériences originales.',
                horaires: { ouverture: '12:00', fermeture: '23:30' },
                tags: ['Fusion', 'Tendance', 'Business Lunch', 'Cocktails'],
                disponible: true,
                specialites: ['Risotto au Thiof', 'Magret de canard au tamarin', 'Tarte Dakar'],
            },
            {
                nom: 'Les Délices de Gorée',
                cuisine: 'Cuisine Créole & Sénégalaise',
                quartier: 'Corniche Ouest',
                adresse: 'Corniche Ouest, face aux Mamelles, Dakar',
                telephone: '+221338694523',
                email: 'delices@goree.sn',
                capacite: 90,
                note: 4.5,
                nbAvis: 389,
                prixMoyen: 9500,
                imageUrl: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1200&q=80',
                description: 'Restaurant inspiré des saveurs de Gorée avec une vue exceptionnelle sur l’océan.',
                horaires: { ouverture: '11:30', fermeture: '23:00' },
                tags: ['Vue Exceptionnelle', 'Romantique', 'Terrasse', 'Coucher de Soleil'],
                disponible: false,
                specialites: ['Accras de crevettes', 'Poisson braisé sauce créole', 'Punch au bissap'],
            },
            {
                nom: 'Le Thiéboudienne Royal',
                cuisine: 'Sénégalaise Moderne',
                quartier: 'Point E',
                adresse: 'Avenue Cheikh Anta Diop, Point E, Dakar',
                telephone: '+221778901234',
                email: 'royal@thieboudienne.sn',
                capacite: 75,
                note: 4.7,
                nbAvis: 312,
                prixMoyen: 7500,
                imageUrl: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1200&q=80',
                description: 'Classiques sénégalais revisités avec élégance dans un cadre moderne et accessible.',
                horaires: { ouverture: '12:00', fermeture: '22:00' },
                tags: ['Moderne', 'Abordable', 'Vegan Options', 'Étudiant-Friendly'],
                disponible: true,
                specialites: ['Thiéboudienne Royal', 'Yassa Bœuf', 'Supakandja', 'Caakry revisité'],
            },
        ];
        await this.restaurantsRepository.save(this.restaurantsRepository.create(restaurants));
        this.logger.log('Restaurants de démonstration créés');
    }
};
exports.SeedService = SeedService;
exports.SeedService = SeedService = SeedService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(restaurant_entity_1.Restaurant)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], SeedService);
//# sourceMappingURL=seed.service.js.map