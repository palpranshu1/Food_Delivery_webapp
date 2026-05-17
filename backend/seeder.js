import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';
import Restaurant from './models/Restaurant.js';
import Food from './models/Food.js';
import Category from './models/Category.js';
import Order from './models/Order.js';

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await Order.deleteMany();
    await Food.deleteMany();
    await Restaurant.deleteMany();
    await Category.deleteMany();
    await User.deleteMany();

    const createdUser = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'password',
      role: 'admin'
    });

    // 1. Create Categories
    const categoriesData = [
      { name: 'Pizza', image: '🍕' },
      { name: 'Burgers', image: '🍔' },
      { name: 'Indian', image: '🍛' },
      { name: 'Chinese', image: '🍜' },
      { name: 'Healthy', image: '🥗' },
      { name: 'Desserts', image: '🍰' },
      { name: 'Drinks', image: '🥤' }
    ];
    const categories = await Category.insertMany(categoriesData);
    
    const catMap = {};
    categories.forEach(c => catMap[c.name] = c._id);

    // 2. Create Restaurants
    const r1 = await Restaurant.create({
      name: 'Pizza Hut',
      image: 'https://images.unsplash.com/photo-1604381538336-b5e59cf0d741?auto=format&fit=crop&q=80&w=800',
      description: 'The world\'s most famous pizza chain.',
      address: 'Central Mall, Main Street',
      rating: 4.2,
      numReviews: 450,
      deliveryTime: '25-35 mins',
      cuisineTypes: ['Italian', 'Pizza'],
      owner: createdUser._id,
    });

    const r2 = await Restaurant.create({
      name: 'Burger King',
      image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=800',
      description: 'Home of the Whopper.',
      address: 'Downtown Avenue',
      rating: 4.4,
      numReviews: 890,
      deliveryTime: '20-30 mins',
      cuisineTypes: ['American', 'Burgers'],
      owner: createdUser._id,
    });

    const r3 = await Restaurant.create({
      name: 'Biryani Blues',
      image: 'https://images.unsplash.com/photo-1589302168068-964664d93cb0?auto=format&fit=crop&q=80&w=800',
      description: 'Authentic Hyderabadi Dum Biryani.',
      address: 'Food Court, City Center',
      rating: 4.7,
      numReviews: 1200,
      deliveryTime: '35-50 mins',
      cuisineTypes: ['Indian', 'Mughlai'],
      owner: createdUser._id,
    });

    const r4 = await Restaurant.create({
      name: 'Chinese Wok',
      image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&q=80&w=800',
      description: 'Fresh and spicy oriental street food.',
      address: 'Sector 29 Market',
      rating: 4.1,
      numReviews: 320,
      deliveryTime: '30-40 mins',
      cuisineTypes: ['Chinese', 'Asian'],
      owner: createdUser._id,
    });

    const r5 = await Restaurant.create({
      name: 'Green Bowl',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
      description: 'Healthy, organic and fresh salads.',
      address: 'Fitness Club Lane',
      rating: 4.9,
      numReviews: 540,
      deliveryTime: '15-25 mins',
      cuisineTypes: ['Healthy', 'Salads'],
      owner: createdUser._id,
    });

    const r6 = await Restaurant.create({
      name: 'Sweet Tooth Bakery',
      image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800',
      description: 'Cakes, pastries, and everything sweet.',
      address: 'Baker Street',
      rating: 4.6,
      numReviews: 800,
      deliveryTime: '20-30 mins',
      cuisineTypes: ['Desserts', 'Bakery'],
      owner: createdUser._id,
    });

    // 3. Create Foods
    await Food.insertMany([
      // Pizza Hut
      { name: 'Farmhouse Pizza', description: 'Loaded with fresh veggies', price: 399, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500', category: catMap['Pizza'], restaurant: r1._id, isVeg: true },
      { name: 'Chicken Pepperoni', description: 'Classic pepperoni with extra cheese', price: 499, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500', category: catMap['Pizza'], restaurant: r1._id, isVeg: false },
      { name: 'Garlic Bread', description: 'Freshly baked garlic breadsticks', price: 129, image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=500', category: catMap['Pizza'], restaurant: r1._id, isVeg: true },
      { name: 'Choco Lava Cake', description: 'Gooey chocolate center', price: 99, image: 'https://images.unsplash.com/photo-1511381939415-e440c9a59d52?auto=format&fit=crop&w=500', category: catMap['Desserts'], restaurant: r1._id, isVeg: true },

      // Burger King
      { name: 'Veg Whopper', description: 'Our signature veg burger', price: 149, image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=500', category: catMap['Burgers'], restaurant: r2._id, isVeg: true },
      { name: 'Chicken Whopper', description: 'Flame grilled chicken patty', price: 179, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500', category: catMap['Burgers'], restaurant: r2._id, isVeg: false },
      { name: 'French Fries', description: 'Crispy golden fries', price: 99, image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=500', category: catMap['Burgers'], restaurant: r2._id, isVeg: true },
      
      // Biryani Blues
      { name: 'Chicken Dum Biryani', description: 'Aromatic basmati rice with tender chicken', price: 299, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500', category: catMap['Indian'], restaurant: r3._id, isVeg: false },
      { name: 'Paneer Biryani', description: 'Fragrant rice with spiced paneer', price: 249, image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=500', category: catMap['Indian'], restaurant: r3._id, isVeg: true },
      { name: 'Chicken Tikka', description: 'Juicy roasted chicken chunks', price: 220, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=500', category: catMap['Indian'], restaurant: r3._id, isVeg: false },
      
      // Chinese Wok
      { name: 'Hakka Noodles', description: 'Wok tossed noodles with veggies', price: 180, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=500', category: catMap['Chinese'], restaurant: r4._id, isVeg: true },
      { name: 'Chilli Chicken', description: 'Spicy chicken in soya sauce', price: 240, image: 'https://images.unsplash.com/photo-1623653387945-2fd25214f8fc?auto=format&fit=crop&w=500', category: catMap['Chinese'], restaurant: r4._id, isVeg: false },
      { name: 'Veg Manchurian', description: 'Deep fried veggie balls in gravy', price: 190, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=500', category: catMap['Chinese'], restaurant: r4._id, isVeg: true },

      // Green Bowl
      { name: 'Quinoa Salad', description: 'Superfood salad with lemon vinaigrette', price: 250, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500', category: catMap['Healthy'], restaurant: r5._id, isVeg: true },
      { name: 'Grilled Chicken Salad', description: 'Lean protein with greens', price: 280, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500', category: catMap['Healthy'], restaurant: r5._id, isVeg: false },
      { name: 'Detox Smoothie', description: 'Spinach, apple, and ginger', price: 150, image: 'https://images.unsplash.com/photo-1610970881699-44a5587ce574?auto=format&fit=crop&w=500', category: catMap['Drinks'], restaurant: r5._id, isVeg: true },

      // Sweet Tooth Bakery
      { name: 'Red Velvet Cake', description: 'Classic red velvet slice', price: 160, image: 'https://images.unsplash.com/photo-1586788224331-947f68671caf?auto=format&fit=crop&w=500', category: catMap['Desserts'], restaurant: r6._id, isVeg: true },
      { name: 'Chocolate Brownie', description: 'Fudgy walnut brownie', price: 120, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500', category: catMap['Desserts'], restaurant: r6._id, isVeg: true },
      { name: 'Cold Coffee', description: 'Thick and creamy frappe', price: 140, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500', category: catMap['Drinks'], restaurant: r6._id, isVeg: true }
    ]);

    console.log('Huge Database Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
};

importData();
