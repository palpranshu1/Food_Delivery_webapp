import express from 'express';
import {
  getRestaurants,
  getRestaurantById,
  createRestaurant,
} from '../controllers/restaurantController.js';
import { protect, admin } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/').get(getRestaurants).post(protect, admin, createRestaurant);
router.route('/:id').get(getRestaurantById);

export default router;
