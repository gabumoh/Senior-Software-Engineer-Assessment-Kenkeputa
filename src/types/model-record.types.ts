export interface Restaurant {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    price: number;
    cuisine: string;
    open_time: string;
    close_time: string;
    distance_meters?: number;
}
