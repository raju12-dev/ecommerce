import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { useCart } from './context/CartContext';
import { FaHome, FaBox, FaShoppingCart, FaSignInAlt, FaUserPlus, FaTachometerAlt, FaSignOutAlt, FaWarehouse } from 'react-icons/fa';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';

const App = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-green-50">
        <nav className="bg-gradient-to-r from-green-600 to-cyan-600 text-white shadow-lg">
          <div className="container mx-auto px-4 py-3 flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold hover:text-green-200 transition-colors">
              Wholesale E-Commerce
            </Link>
            <div className="flex space-x-6">
              <Link to="/" className="flex items-center hover:text-green-200 transition-colors">
                <FaHome className="mr-1" /> Home
              </Link>
              <Link to="/products" className="flex items-center hover:text-green-200 transition-colors">
                <FaBox className="mr-1" /> Products
              </Link>
              <Link to="/cart" className="flex items-center hover:text-green-200 transition-colors relative">
                <FaShoppingCart className="mr-1" /> Cart
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </Link>
              {!user ? (
                <>
                  <Link to="/login" className="flex items-center hover:text-green-200 transition-colors">
                    <FaSignInAlt className="mr-1" /> Login
                  </Link>
                  <Link to="/register" className="flex items-center hover:text-green-200 transition-colors">
                    <FaUserPlus className="mr-1" /> Register
                  </Link>
                </>
              ) : (
                <>
                  {user.role === 'wholesaler' && (
                    <>
                      <Link to="/dashboard" className="flex items-center hover:text-green-200 transition-colors">
                        <FaTachometerAlt className="mr-1" /> Dashboard
                      </Link>
                      <Link to="/inventory" className="flex items-center hover:text-green-200 transition-colors">
                        <FaWarehouse className="mr-1" /> Inventory
                      </Link>
                    </>
                  )}
                  <span className="flex items-center text-green-200">
                    Welcome, {user.email}
                  </span>
                  <button onClick={logout} className="flex items-center hover:text-red-300 transition-colors">
                    <FaSignOutAlt className="mr-1" /> Logout
                  </button>
                </>
              )}
            </div>
          </div>
        </nav>
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </main>
        <footer className="bg-green-800 text-white p-4 text-center">
          <p>&copy; 2025 Wholesale E-Commerce. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
};

export default App;