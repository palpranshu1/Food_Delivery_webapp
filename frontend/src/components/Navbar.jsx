import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingCart, User, LogOut, Menu, X, UtensilsCrossed } from 'lucide-react';
import { logout } from '../redux/slices/authSlice';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-primary text-white p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300 shadow-md shadow-primary/30">
                <UtensilsCrossed size={24} />
              </div>
              <span className="font-bold text-2xl tracking-tight text-slate-800">
                Foodie<span className="text-primary">Hub</span>
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/restaurants" className="text-slate-600 hover:text-primary font-medium transition-colors">Restaurants</Link>
            <Link to="/offers" className="text-slate-600 hover:text-primary font-medium transition-colors">Offers</Link>
            
            <div className="flex items-center space-x-4">
              <Link to="/cart" className="relative text-slate-600 hover:text-primary transition-colors p-2 rounded-full hover:bg-slate-100">
                <ShoppingCart size={22} />
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-500 rounded-full">
                  0
                </span>
              </Link>
              
              {userInfo ? (
                <div className="relative group">
                  <button className="flex items-center gap-2 text-slate-600 hover:text-primary font-medium transition-colors p-2 rounded-full hover:bg-slate-100">
                    <img src={userInfo.profileImage || 'https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg'} alt="Avatar" className="w-8 h-8 rounded-full border border-slate-200" />
                    <span>{userInfo.name.split(' ')[0]}</span>
                  </button>
                  <div className="absolute right-0 w-48 mt-2 py-2 bg-white rounded-xl shadow-xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right scale-95 group-hover:scale-100">
                    <Link to="/profile" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary">Profile</Link>
                    <Link to="/orders" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary">Orders</Link>
                    {userInfo.role === 'admin' && (
                      <Link to="/admin" className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary">Dashboard</Link>
                    )}
                    <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-medium">Logout</button>
                  </div>
                </div>
              ) : (
                <Link to="/login" className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white font-medium rounded-full hover:bg-primary transition-colors duration-300 shadow-md">
                  <User size={18} />
                  <span>Sign In</span>
                </Link>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <Link to="/cart" className="relative mr-4 text-slate-600">
              <ShoppingCart size={24} />
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-500 rounded-full">0</span>
            </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 hover:text-primary">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 shadow-lg absolute w-full">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <Link to="/restaurants" className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-primary hover:bg-slate-50 rounded-lg">Restaurants</Link>
            <Link to="/offers" className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-primary hover:bg-slate-50 rounded-lg">Offers</Link>
            {userInfo ? (
              <>
                <Link to="/profile" className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-primary hover:bg-slate-50 rounded-lg">Profile</Link>
                <Link to="/orders" className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-primary hover:bg-slate-50 rounded-lg">Orders</Link>
                <button onClick={handleLogout} className="block w-full text-left px-3 py-3 text-base font-medium text-red-600 hover:bg-red-50 rounded-lg">Logout</button>
              </>
            ) : (
              <Link to="/login" className="block mt-4 text-center px-4 py-3 bg-primary text-white font-medium rounded-full shadow-md">Sign In</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
