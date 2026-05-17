import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRestaurantFoods } from '../redux/slices/restaurantSlice';
import { addToCart } from '../redux/slices/cartSlice';
import { Star, Clock, Plus, Minus, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const RestaurantDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  
  const { restaurantFoods, loading, error } = useSelector((state) => state.restaurant);

  useEffect(() => {
    dispatch(fetchRestaurantFoods(id));
  }, [dispatch, id]);

  const addToCartHandler = (food) => {
    dispatch(addToCart({
      food: food._id,
      name: food.name,
      image: food.image,
      price: food.price,
      restaurant: id,
      qty: 1
    }));
    toast.success(`${food.name} added to cart`);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {loading ? (
        <div className="text-center py-20 text-slate-500">Loading menu...</div>
      ) : error ? (
        <div className="text-center py-20 text-red-500">{error}</div>
      ) : (
        <>
          {/* Hero Section */}
          <div className="relative w-full h-[400px] mb-12">
            <img 
              src={restaurantFoods.length > 0 ? restaurantFoods[0].restaurant.image : 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4'} 
              alt="Restaurant" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 w-full">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 max-w-2xl text-white shadow-2xl">
                  <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-md">
                    {restaurantFoods.length > 0 ? restaurantFoods[0].restaurant.name : 'Restaurant'}
                  </h1>
                  <p className="text-lg text-slate-200 mb-6 drop-shadow-sm">
                    {restaurantFoods.length > 0 && restaurantFoods[0].restaurant.description}
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm font-medium">
                    <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl">
                      <Star size={18} className="text-yellow-400 fill-yellow-400" />
                      <span>{restaurantFoods.length > 0 ? restaurantFoods[0].restaurant.rating : '4.5'} Rating</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl">
                      <Clock size={18} className="text-white" />
                      <span>{restaurantFoods.length > 0 ? restaurantFoods[0].restaurant.deliveryTime : '30 mins'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-slate-900">Recommended For You</h2>
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                <span className="text-sm font-medium text-slate-600">Veg</span>
                <span className="w-3 h-3 rounded-full bg-red-500 ml-3"></span>
                <span className="text-sm font-medium text-slate-600">Non-Veg</span>
              </div>
            </div>
            
            {restaurantFoods.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 text-center shadow-sm border border-slate-100">
                <p className="text-slate-500 text-lg">Menu is currently unavailable for this restaurant.</p>
              </div>
            ) : (
              <motion.div 
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
                }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {restaurantFoods.map((food) => (
                  <motion.div 
                    key={food._id} 
                    variants={{
                      hidden: { y: 20, opacity: 0 },
                      visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 24 } }
                    }}
                    className="group bg-white p-5 rounded-3xl shadow-sm border border-slate-100 hover:shadow-2xl hover:-translate-y-1 hover:border-primary/30 transition-all duration-300 flex flex-col sm:flex-row gap-5"
                  >
                    <div className="w-full sm:w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0 relative">
                      <img src={food.image} alt={food.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm p-1 rounded shadow-sm">
                        {food.isVeg ? (
                          <div className="w-4 h-4 border-2 border-green-500 flex items-center justify-center p-[2px] rounded-sm">
                            <span className="w-full h-full bg-green-500 rounded-full"></span>
                          </div>
                        ) : (
                          <div className="w-4 h-4 border-2 border-red-500 flex items-center justify-center p-[2px] rounded-sm">
                            <span className="w-full h-full bg-red-500 rounded-full"></span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-bold text-slate-900 text-xl leading-tight group-hover:text-primary transition-colors">{food.name}</h3>
                        <p className="text-slate-500 text-sm mt-2 line-clamp-2 leading-relaxed">{food.description}</p>
                      </div>
                      <div className="flex justify-between items-center mt-4">
                        <span className="font-extrabold text-xl text-slate-900">₹{food.price}</span>
                        <motion.button 
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => addToCartHandler(food)}
                          disabled={!food.isAvailable}
                          className="flex items-center gap-2 bg-slate-100 text-slate-900 px-5 py-2.5 rounded-xl font-bold hover:bg-primary hover:text-white transition-all shadow-sm disabled:opacity-50 hover:shadow-md hover:shadow-primary/30"
                        >
                          <Plus size={18} /> Add
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default RestaurantDetails;
