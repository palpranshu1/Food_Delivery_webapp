import Food from '../models/Food.js';

// @desc    Get all foods
// @route   GET /api/foods
// @access  Public
const getFoods = async (req, res) => {
  const keyword = req.query.keyword
    ? {
        name: {
          $regex: req.query.keyword,
          $options: 'i',
        },
      }
    : {};

  const foods = await Food.find({ ...keyword }).populate('restaurant', 'name');
  res.json(foods);
};

// @desc    Get single food
// @route   GET /api/foods/:id
// @access  Public
const getFoodById = async (req, res) => {
  const food = await Food.findById(req.params.id).populate('restaurant', 'name');

  if (food) {
    res.json(food);
  } else {
    res.status(404).json({ message: 'Food not found' });
  }
};

// @desc    Create a food item
// @route   POST /api/foods
// @access  Private/Admin
const createFood = async (req, res) => {
  const { name, price, description, image, restaurant, category, isVeg } = req.body;

  const food = new Food({
    name,
    price,
    description,
    image,
    restaurant,
    category,
    isVeg,
  });

  const createdFood = await food.save();
  res.status(201).json(createdFood);
};

// @desc    Get foods by restaurant
// @route   GET /api/foods/restaurant/:id
// @access  Public
const getFoodsByRestaurant = async (req, res) => {
  const foods = await Food.find({ restaurant: req.params.id });
  res.json(foods);
};

export { getFoods, getFoodById, createFood, getFoodsByRestaurant };
