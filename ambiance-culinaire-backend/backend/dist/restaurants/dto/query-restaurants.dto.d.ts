export declare class QueryRestaurantsDto {
    recherche?: string;
    cuisine?: string;
    quartier?: string;
    disponible?: boolean;
    tri?: 'note' | 'prix_asc' | 'prix_desc' | 'nom';
    limit?: number;
}
