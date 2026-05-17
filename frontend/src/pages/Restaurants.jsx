import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Clock, MapPin, Search } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchRestaurants } from '../redux/slices/restaurantSlice';

const Restaurants = () => {
  const dispatch = useDispatch();
  const { restaurants, loading, error } = useSelector((state) => state.restaurant);

  useEffect(() => {
    dispatch(fetchRestaurants());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">All Restaurants</h1>
            <p className="text-slate-500 mt-2">Find the best places to eat around you</p>
          </div>
          
          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-slate-400" />
            </div>
            <input 
              type="text" 
              className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white shadow-sm transition-all"
              placeholder="Search restaurants or cuisines..."
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          <button className="px-5 py-2 bg-slate-900 text-white rounded-full font-medium whitespace-nowrap">All</button>
          <button className="px-5 py-2 bg-white text-slate-700 border border-slate-200 rounded-full font-medium whitespace-nowrap hover:bg-slate-50">Rating 4.0+</button>
          <button className="px-5 py-2 bg-white text-slate-700 border border-slate-200 rounded-full font-medium whitespace-nowrap hover:bg-slate-50">Fast Delivery</button>
          <button className="px-5 py-2 bg-white text-slate-700 border border-slate-200 rounded-full font-medium whitespace-nowrap hover:bg-slate-50">Pure Veg</button>
        </div>

        {/* Restaurant Grid */}
        {loading ? (
          <div className="text-center py-20 text-slate-500">Loading restaurants...</div>
        ) : error ? (
          <div className="text-center py-20 text-red-500">{error}</div>
        ) : (
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {restaurants.map((restaurant, idx) => (
              <motion.div 
                key={restaurant._id}
                variants={{
                  hidden: { y: 20, opacity: 0 },
                  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 24 } }
                }}
                className={`bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group ${!restaurant.isAvailable ? 'opacity-70 grayscale-[0.5]' : ''}`}
              >
                <Link to={`/restaurants/${restaurant._id}`} className="block">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={restaurant.image} 
                  alt={restaurant.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {!restaurant.isAvailable && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="bg-white text-slate-900 px-4 py-2 rounded-full font-bold text-sm">Currently Closed</span>
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                  <Star size={14} className="text-yellow-500 fill-yellow-500" />
                  <span className="font-bold text-sm">{restaurant.rating}</span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-slate-900 truncate pr-4">{restaurant.name}</h3>
                </div>
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{restaurant.deliveryTime}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {restaurant.cuisineTypes.map((cuisine, index) => (
                    <span key={index} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md font-medium">
                      {cuisine}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
          </motion.div>
        )}

      </div>
    </div>
  );
};

export default Restaurants;
