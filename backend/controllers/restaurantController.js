import Restaurant from '../models/Restaurant.js';

// @desc    Get all restaurants
// @route   GET /api/restaurants
// @access  Public
const getRestaurants = async (req, res) => {
  const keyword = req.query.keyword
    ? {
        name: {
          $regex: req.query.keyword,
          $options: 'i',
        },
      }
    : {};

  const restaurants = await Restaurant.find({ ...keyword });
  res.json(restaurants);
};

// @desc    Get single restaurant
// @route   GET /api/restaurants/:id
// @access  Public
const getRestaurantById = async (req, res) => {
  const restaurant = await Restaurant.findById(req.params.id);

  if (restaurant) {
    res.json(restaurant);
  } else {
    res.status(404).json({ message: 'Restaurant not found' });
  }
};

// @desc    Create a restaurant
// @route   POST /api/restaurants
// @access  Private/Admin
const createRestaurant = async (req, res) => {
  const { name, image, description, address, deliveryTime, cuisineTypes } = req.body;

  const restaurant = new Restaurant({
    name,
    image,
    description,
    address,
    deliveryTime,
    cuisineTypes,
    owner: req.user._id,
  });

  const createdRestaurant = await restaurant.save();
  res.status(201).json(createdRestaurant);
};

export { getRestaurants, getRestaurantById, createRestaurant };
