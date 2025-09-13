import { Router } from "express";
import RestaurantController from "../controllers/restaurant.controller";

const router = Router();
const controller = new RestaurantController();

router.get('/', controller.fetchRestaurants.bind(controller));

export default router;