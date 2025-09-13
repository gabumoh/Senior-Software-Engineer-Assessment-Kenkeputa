import { Pool } from 'pg';
import dotenv from 'dotenv';
import { Restaurant } from '../types';

dotenv.config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

class RestaurantModel {
    async findNearbyRestaurants(
        lat: number,
        lng: number,
        radiusMeters: number,
        limit: number,
        offset: number
    ): Promise<Restaurant[]> {
        let client;
        try {
            client = await pool.connect();
            const { rows } = await client.query<Restaurant>(
                `
                SELECT id, name, latitude, longitude, price, cuisine, open_time, close_time,
                    earth_distance(ll_to_earth($1, $2), ll_to_earth(latitude, longitude)) AS distance_meters
                FROM restaurants
                WHERE earth_box(ll_to_earth($1, $2), $3) @> ll_to_earth(latitude, longitude)
                    AND earth_distance(ll_to_earth($1, $2), ll_to_earth(latitude, longitude)) <= $3
                ORDER BY distance_meters ASC
                LIMIT $4 OFFSET $5
                `,
                [lat, lng, radiusMeters, limit, offset]
            );
            return rows;
        } catch (e) {
            console.error('An error occurred finding restaurants Ref:', e);
            return [];
        } finally {
            if (client) {
                client.release();
            }
        }
    }

    async countNearbyRestaurants(
        lat: number,
        lng: number,
        radiusMeters: number
    ): Promise<number> {
        let client;
        try {
            client = await pool.connect();
            const { rows } = await client.query<{ count: string }>(
                `
                SELECT COUNT(*) 
                FROM restaurants
                WHERE earth_box(ll_to_earth($1, $2), $3) @> ll_to_earth(latitude, longitude)
                    AND earth_distance(ll_to_earth($1, $2), ll_to_earth(latitude, longitude)) <= $3
                `,
                [lat, lng, radiusMeters]
            );
            return parseInt(rows[0].count, 10);
        } catch (e) {
            console.error('An error occurred counting restaurants Ref:', e);
            return -1;
        } finally {
            if (client) {
                client.release();
            }
        }
    }
}

export default RestaurantModel;