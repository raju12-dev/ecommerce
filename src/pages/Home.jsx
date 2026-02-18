import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingBag, FaStore, FaChartLine } from 'react-icons/fa';

const Home = () => {
  return (
    <div className="bg-gradient-to-br from-green-50 to-cyan-50 min-h-screen">
      <div className="container mx-auto p-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-green-600 to-cyan-600 bg-clip-text text-transparent">
            Wholesale E-Commerce
          </h1>
          <p className="text-xl text-gray-600 mb-8">Connect wholesalers and retailers in one seamless platform</p>
          <Link to="/products" className="bg-gradient-to-r from-green-500 to-cyan-600 hover:from-green-600 hover:to-cyan-700 text-white py-3 px-8 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 inline-flex items-center">
            <FaShoppingBag className="mr-2" /> Start Shopping
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
            <div className="text-center">
              <FaStore className="text-4xl text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-2 text-gray-800">For Retailers</h2>
              <p className="text-gray-600">Discover wholesale products at competitive prices for your shop.</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
            <div className="text-center">
              <FaChartLine className="text-4xl text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-2 text-gray-800">For Wholesalers</h2>
              <p className="text-gray-600">Manage your inventory, add products, and grow your business.</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
            <div className="text-center">
              <FaShoppingBag className="text-4xl text-cyan-500 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-2 text-gray-800">Easy Transactions</h2>
              <p className="text-gray-600">Secure and fast checkout process for all your needs.</p>
            </div>
          </div>
        </div>
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Featured Products</h2>
          <p className="text-gray-600 mb-6">Check out our latest wholesale offerings</p>
          <Link to="/products" className="bg-green-800 hover:bg-green-900 text-white py-2 px-6 rounded-lg transition-colors">
            View All Products
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;