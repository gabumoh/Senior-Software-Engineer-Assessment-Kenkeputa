import RestaurantModel from "../models/restaurant.model";
import { DynamicObjectType, FilterOptions, Restaurant, TimeString } from "../types";
import { haversineDistanceKm } from "../utils/haversine";

class RestaurantService {
    private model: RestaurantModel;

    constructor() {
        this.model = new RestaurantModel();
    }

    public isOpenNow(
        openTime: string,
        closeTime: string,
        nowDate = new Date()
    ): boolean {
        try {
            const [oh, om] = openTime.split(':').map(Number);
            const [ch, cm] = closeTime.split(':').map(Number);

            const open = new Date(nowDate);
            open.setHours(oh, om, 0, 0);

            let close = new Date(nowDate);
            close.setHours(ch, cm, 0, 0);

            // Handle overnight (close < open)
            if (close <= open) {
                close.setDate(close.getDate() + 1);
            }

            return nowDate >= open && nowDate <= close;
        } catch (e) {
            console.error('An error occurred checking if restaurant is open Ref:', e);
            return false;
        }
    }

    async getNearbyRestaurants(opts: FilterOptions): Promise<DynamicObjectType> {
        try {
            const { lat, lng, radiusKm = 5, price, cuisine, openNow, page = 1, limit = 10 } = opts;

            const radiusMeters = radiusKm * 1000;
            const offset = (page - 1) * limit;

            let results = await this.model.findNearbyRestaurants(lat, lng, radiusMeters, limit, offset);

            // Apply filters (after DB distance filter)
            if (price && price.length > 0) {
                const set = new Set(price);
                results = results.filter(r => set.has(r.price));
            }

            if (cuisine) {
                const cLower = cuisine.toLowerCase();
                results = results.filter(r => r.cuisine.toLowerCase().includes(cLower));
            }

            if (openNow) {
                results = results.filter(r => this.isOpenNow(r.open_time, r.close_time));
            }

            const total = await this.model.countNearbyRestaurants(lat, lng, radiusMeters);

            return {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
                results
            };
        } catch (e) {
            console.error('An error occurred getting nearby restaurants Ref:', e);
            return {
                error: 'internal server error'
            }; 
        }
    }
}

export default RestaurantService;
