import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { clearCartItems } from '../redux/slices/cartSlice';
import { createOrder, orderReset } from '../redux/slices/orderSlice';
import toast from 'react-hot-toast';

const PlaceOrder = () => {
  const cart = useSelector((state) => state.cart);
  const { cartItems, shippingAddress, restaurantId } = cart;
  
  const { order, success, error, loading } = useSelector((state) => state.order);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (success) {
      toast.success('Order Placed Successfully!');
      dispatch(clearCartItems());
      dispatch(orderReset());
      navigate('/profile');
    }
    if (error) {
      toast.error(error);
    }
  }, [success, error, navigate, dispatch]);

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const taxPrice = Number((0.05 * itemsPrice).toFixed(2));
  const shippingPrice = itemsPrice > 500 ? 0 : 40;
  const totalPrice = itemsPrice + taxPrice + shippingPrice;

  const placeOrderHandler = () => {
    dispatch(createOrder({
      orderItems: cartItems,
      shippingAddress,
      paymentMethod: 'Razorpay',
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
      restaurant: restaurantId
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Shipping</h2>
              <p className="text-slate-600">
                <strong>Address: </strong>
                {shippingAddress.address}, {shippingAddress.city} {shippingAddress.postalCode}, {shippingAddress.country}
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Payment Method</h2>
              <p className="text-slate-600">
                <strong>Method: </strong>
                Razorpay
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Order Items</h2>
              {cartItems.length === 0 ? (
                <p>Your cart is empty</p>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item, index) => (
                    <div key={index} className="flex items-center justify-between border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                      <div className="flex items-center gap-4">
                        <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
                        <span className="font-medium text-slate-900">{item.name}</span>
                      </div>
                      <div className="text-slate-600 font-medium">
                        {item.qty} x ₹{item.price} = ₹{item.qty * item.price}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 sticky top-24">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4 text-sm text-slate-600 mb-6 border-b border-slate-100 pb-6">
                <div className="flex justify-between">
                  <span>Items</span>
                  <span className="font-semibold text-slate-900">₹{itemsPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-semibold text-slate-900">₹{shippingPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span className="font-semibold text-slate-900">₹{taxPrice.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-xl font-bold text-slate-900 mb-8">
                <span>Total</span>
                <span>₹{totalPrice.toFixed(2)}</span>
              </div>

              <button 
                onClick={placeOrderHandler}
                disabled={cartItems.length === 0 || loading}
                className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-primary transition-colors shadow-md disabled:opacity-50"
              >
                {loading ? 'Processing...' : 'Place Order & Pay'}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;
