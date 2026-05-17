import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getMyOrders } from '../redux/slices/orderSlice';
import { motion } from 'framer-motion';
import { User, Package, Clock, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { userInfo } = useSelector((state) => state.auth);
  const { myOrders, loading, error } = useSelector((state) => state.order);

  useEffect(() => {
    if (!userInfo) {
      navigate('/login');
    } else {
      dispatch(getMyOrders());
    }
  }, [dispatch, navigate, userInfo]);

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 sticky top-24">
              <div className="flex flex-col items-center text-center mb-6 border-b border-slate-100 pb-6">
                <div className="w-24 h-24 bg-primary/20 text-primary rounded-full flex items-center justify-center text-3xl font-bold mb-4">
                  {userInfo?.name?.charAt(0).toUpperCase()}
                </div>
                <h2 className="text-xl font-bold text-slate-900">{userInfo?.name}</h2>
                <p className="text-slate-500">{userInfo?.email}</p>
                <p className="text-slate-500 text-sm mt-1">{userInfo?.phone}</p>
              </div>
              
              <div className="space-y-2">
                <button className="w-full flex items-center gap-3 px-4 py-3 bg-slate-900 text-white rounded-xl font-medium transition-colors">
                  <Package size={18} /> My Orders
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-xl font-medium transition-colors">
                  <User size={18} /> Account Settings
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Order History</h2>
            
            {loading ? (
              <div className="text-center py-20 text-slate-500">Loading orders...</div>
            ) : error ? (
              <div className="text-center py-20 text-red-500">{error}</div>
            ) : myOrders.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 text-center shadow-sm border border-slate-100">
                <p className="text-slate-500 text-lg mb-4">You haven't placed any orders yet.</p>
                <button onClick={() => navigate('/restaurants')} className="bg-primary text-white px-6 py-2 rounded-xl font-medium hover:bg-green-600 transition-colors">
                  Browse Restaurants
                </button>
              </div>
            ) : (
              <motion.div 
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
                }}
                className="space-y-6"
              >
                {myOrders.map((order) => (
                  <motion.div 
                    key={order._id}
                    variants={{
                      hidden: { y: 20, opacity: 0 },
                      visible: { y: 0, opacity: 1 }
                    }}
                    className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100"
                  >
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-slate-100 pb-4 mb-4 gap-4">
                      <div>
                        <p className="text-sm text-slate-500 mb-1">Order ID: <span className="font-mono text-slate-900">{order._id}</span></p>
                        <p className="text-sm text-slate-500 flex items-center gap-1">
                          <Clock size={14} /> {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${order.isPaid ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {order.isPaid ? 'PAID' : 'NOT PAID'}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${order.orderStatus === 'Delivered' ? 'bg-green-100 text-green-700' : order.orderStatus === 'Processing' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {order.orderStatus}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {order.orderItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover bg-slate-100" />
                            <div>
                              <p className="font-bold text-slate-900">{item.name}</p>
                              <p className="text-sm text-slate-500">Qty: {item.qty}</p>
                            </div>
                          </div>
                          <p className="font-bold text-slate-900">₹{item.price * item.qty}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center">
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <MapPin size={16} />
                        <span className="truncate max-w-[200px] sm:max-w-sm">
                          {order.shippingAddress.address}, {order.shippingAddress.city}
                        </span>
                      </div>
                      <p className="text-xl font-extrabold text-slate-900">
                        Total: <span className="text-primary">₹{order.totalPrice}</span>
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
