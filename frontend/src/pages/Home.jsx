import React from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, ArrowRight, Star, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white py-20 lg:py-32">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-900/50 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover object-center opacity-40"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.span 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
                className="inline-block py-1.5 px-4 rounded-full bg-primary/20 text-primary border border-primary/30 text-sm font-bold mb-6 backdrop-blur-sm shadow-lg shadow-primary/20"
              >
                🚀 Fastest Delivery in Town
              </motion.span>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
                Craving something <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-green-400 to-emerald-300">delicious?</span>
              </h1>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-lg md:text-xl text-slate-300 mb-10 max-w-lg leading-relaxed"
              >
                Discover the best food and drinks in your area. Delivered hot and fresh to your door within 45 minutes.
              </motion.p>

              {/* Search Bar */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="bg-white/95 backdrop-blur-md p-2 rounded-2xl flex flex-col sm:flex-row items-center gap-2 shadow-2xl max-w-xl border border-white/20"
              >
                <div className="flex items-center gap-2 w-full px-4 py-3 sm:py-0 border-b sm:border-b-0 sm:border-r border-slate-200">
                  <MapPin className="text-slate-400" size={20} />
                  <input 
                    type="text" 
                    placeholder="Enter your address..." 
                    className="w-full bg-transparent border-none outline-none text-slate-800 placeholder:text-slate-400"
                  />
                </div>
                <button className="w-full sm:w-auto bg-primary hover:bg-green-600 text-white px-8 py-4 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
                  Find Food <ArrowRight size={18} />
                </button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Eat what makes you happy</h2>
            <p className="text-slate-500">Explore our wide variety of categories</p>
          </div>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6"
        >
          {[
            { name: 'Pizza', image: '🍕', color: 'bg-orange-100', text: 'text-orange-600' },
            { name: 'Burger', image: '🍔', color: 'bg-yellow-100', text: 'text-yellow-600' },
            { name: 'Sushi', image: '🍣', color: 'bg-red-100', text: 'text-red-600' },
            { name: 'Healthy', image: '🥗', color: 'bg-green-100', text: 'text-green-600' },
            { name: 'Desserts', image: '🍰', color: 'bg-pink-100', text: 'text-pink-600' },
            { name: 'Drinks', image: '🥤', color: 'bg-blue-100', text: 'text-blue-600' },
          ].map((cat, idx) => (
            <motion.div 
              key={idx}
              variants={{
                hidden: { y: 20, opacity: 0 },
                visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 24 } }
              }}
              whileHover={{ y: -8, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center justify-center p-6 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
            >
              <div className={`w-20 h-20 rounded-2xl ${cat.color} flex items-center justify-center text-4xl mb-4 group-hover:rotate-12 transition-transform duration-300 shadow-inner`}>
                {cat.image}
              </div>
              <span className={`font-bold ${cat.text}`}>{cat.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </section>
      
      {/* Popular Restaurants placeholder */}
      <section className="py-20 bg-slate-100/50 border-y border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-10 text-center">Popular Restaurants</h2>
          <div className="text-center text-slate-500">
            Restaurant cards will be loaded here dynamically.
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
