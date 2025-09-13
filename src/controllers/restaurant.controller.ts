import { Request, Response } from "express";
import RestaurantService from "../services/restaurant.service";

class RestaurantController {
    private service: RestaurantService;
    
    constructor() {
        this.service = new RestaurantService();
    }

    async fetchRestaurants(req: Request, res: Response) {
        try {
            const lat = parseFloat(req.query.lat as string);
            const lng = parseFloat(req.query.lng as string);
            const radius = req.query.radius ? parseFloat(req.query.radius as string) : 5;
            const price = req.query.price ? (req.query.price as string).split(',').map(Number) : undefined;
            const cuisine = req.query.cuisine as string | undefined;
            const openNow = req.query.openNow ? req.query.openNow === 'true' : undefined;
            const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
            const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 10;

            if (Number.isNaN(lat) || Number.isNaN(lng)) {
                return res.status(400).json({ error: 'lat and lng are required and must be numbers' });
            }

            const results = await this.service.getNearbyRestaurants({
                lat, lng, radiusKm: radius, price, cuisine, openNow, page, limit
            });

            res.json(results);
        } catch (e) {
            console.error('An error occurred fetching restaurants Ref:', e);
            res.status(500).json({
                error: 'internal server error'
            });
        }
    }
}

export default RestaurantController;
