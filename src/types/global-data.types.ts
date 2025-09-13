export interface DynamicObjectType {
    [key: string]: string | number | boolean | any;
}

export type FilterOptions = {
    lat: number;
    lng: number;
    radiusKm?: number;
    price?: number[];
    cuisine?: string;
    openNow?: boolean;
    page?: number;
    limit?: number;
};

export type TimeString = `${number}:${number}`;