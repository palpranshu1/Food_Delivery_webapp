import express from 'express';
import {
  getFoods,
  getFoodById,
  createFood,
  getFoodsByRestaurant,
} from '../controllers/foodController.js';
import { protect, admin } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/').get(getFoods).post(protect, admin, createFood);
router.route('/restaurant/:id').get(getFoodsByRestaurant);
router.route('/:id').get(getFoodById);

export default router;
