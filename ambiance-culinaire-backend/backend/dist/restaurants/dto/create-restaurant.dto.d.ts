declare class HorairesDto {
    ouverture: string;
    fermeture: string;
}
export declare class CreateRestaurantDto {
    nom: string;
    cuisine: string;
    quartier: string;
    adresse: string;
    telephone: string;
    email: string;
    capacite: number;
    note: number;
    nbAvis: number;
    prixMoyen: number;
    imageUrl: string;
    description: string;
    horaires: HorairesDto;
    tags: string[];
    disponible: boolean;
    specialites: string[];
}
export {};
