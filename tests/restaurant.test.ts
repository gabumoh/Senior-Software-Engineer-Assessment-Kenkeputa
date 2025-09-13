import { haversineDistanceKm } from "../src/utils/haversine";
import RestaurantService from "../src/services/restaurant.service";

describe("haversineDistanceKm", () => {
    it("returns ~0 km for same location", () => {
        const dist = haversineDistanceKm(40.7128, -74.006, 40.7128, -74.006);
        expect(dist).toBeCloseTo(0, 2);
    });

    it("calculates distance between NYC and LA (~3936 km)", () => {
        const dist = haversineDistanceKm(40.7128, -74.006, 34.0522, -118.2437);
        expect(dist).toBeGreaterThan(3900);
        expect(dist).toBeLessThan(4000);
    });
});

describe("RestaurantService.isOpenNow", () => {
    const service = new RestaurantService();

    it("returns true when current time is within open and close", () => {
        const now = new Date("2023-01-01T15:00:00"); // 3 PM
        expect(service.isOpenNow("10:00", "20:00", now)).toBe(true);
    });

    it("returns false when current time is before open", () => {
        const now = new Date("2023-01-01T08:00:00"); // 8 AM
        expect(service.isOpenNow("10:00", "20:00", now)).toBe(false);
    });

    it("handles overnight hours (e.g. 22:00 to 02:00)", () => {
        const now = new Date("2023-01-01T01:00:00"); // 1 AM
        expect(service.isOpenNow("22:00", "02:00", now)).toBe(true);
    });
});

describe("Filtering and Pagination (mock)", () => {
    it("paginates results correctly", () => {
        const restaurants = Array.from({ length: 25 }, (_, i) => ({
            id: i + 1,
            name: `R${i + 1}`
        }));

        const page = 2;
        const limit = 10;
        const start = (page - 1) * limit;
        const end = start + limit;

        const paginated = restaurants.slice(start, end);
        expect(paginated).toHaveLength(10);
        expect(paginated[0].id).toBe(11);
        expect(paginated[9].id).toBe(20);
    });
});
