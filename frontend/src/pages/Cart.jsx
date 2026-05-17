import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { addToCart, removeFromCart } from '../redux/slices/cartSlice';

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;

  const addToCartHandler = (item, qty) => {
    dispatch(addToCart({ ...item, qty }));
  };

  const removeFromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };

  const checkoutHandler = () => {
    navigate('/checkout');
  };

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-xl text-slate-500 mb-4">Your cart is empty</h2>
            <Link to="/restaurants" className="px-6 py-3 bg-primary text-white rounded-xl font-medium inline-block shadow-md">
              Browse Restaurants
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.food} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{item.name}</h3>
                      <p className="text-slate-500 font-medium">₹{item.price}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-3 bg-slate-50 p-1 rounded-xl border border-slate-200">
                      <button 
                        onClick={() => addToCartHandler(item, item.qty - 1)}
                        disabled={item.qty <= 1}
                        className="p-2 text-slate-600 hover:text-primary hover:bg-slate-200 rounded-lg disabled:opacity-50 transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="font-semibold w-4 text-center">{item.qty}</span>
                      <button 
                        onClick={() => addToCartHandler(item, item.qty + 1)}
                        className="p-2 text-slate-600 hover:text-primary hover:bg-slate-200 rounded-lg transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    
                    <div className="w-20 text-right font-bold text-lg">
                      ₹{item.price * item.qty}
                    </div>

                    <button 
                      onClick={() => removeFromCartHandler(item.food)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 sticky top-24">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h2>
                
                <div className="space-y-4 text-sm text-slate-600 mb-6">
                  <div className="flex justify-between">
                    <span>Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)} items)</span>
                    <span className="font-semibold text-slate-900">₹{itemsPrice}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxes & Fees (5%)</span>
                    <span className="font-semibold text-slate-900">₹{(itemsPrice * 0.05).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span className="font-semibold text-slate-900">₹40.00</span>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-4 mb-8">
                  <div className="flex justify-between items-center text-lg font-bold text-slate-900">
                    <span>Total</span>
                    <span>₹{(itemsPrice + (itemsPrice * 0.05) + 40).toFixed(2)}</span>
                  </div>
                </div>

                <button 
                  onClick={checkoutHandler}
                  className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-primary transition-colors shadow-md group"
                >
                  Proceed to Checkout
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
