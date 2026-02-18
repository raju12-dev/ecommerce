import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { FaArrowLeft, FaShoppingCart, FaStar, FaCheck } from 'react-icons/fa';

const ProductDetail = () => {
  const { id } = useParams();
  const { products } = useProducts();
  const { addToCart } = useCart();
  const [addedToCart, setAddedToCart] = useState(false);
  const product = products.find(p => p.id === parseInt(id));

  const handleAddToCart = () => {
    addToCart(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000); // Hide after 2 seconds
  };

  if (!product) return <div className="text-center py-8">Product not found</div>;

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <Link to="/products" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4">
        <FaArrowLeft className="mr-2" /> Back to Products
      </Link>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/2">
            <img src={product.image} alt={product.name} className="w-full h-96 object-cover" />
          </div>
          <div className="md:w-1/2 p-6">
            <h1 className="text-3xl font-bold mb-4 text-gray-800">{product.name}</h1>
            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-yellow-400" />
              ))}
              <span className="ml-2 text-gray-600">(4.5)</span>
            </div>
            <p className="text-gray-600 mb-6">{product.description}</p>
            <div className="flex justify-between items-center mb-6">
              <span className="text-4xl font-bold text-green-600">${product.price}</span>
              <span className={`text-sm px-3 py-1 rounded ${product.stock > 50 ? 'bg-green-100 text-green-800' : product.stock > 0 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                {product.stock > 50 ? 'In Stock' : product.stock > 0 ? 'Low Stock' : 'Out of Stock'}
              </span>
            </div>
            <button
              onClick={handleAddToCart}
              className={`w-full py-3 px-6 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-105 ${
                addedToCart
                  ? 'bg-green-600 text-white'
                  : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white'
              }`}
            >
              {addedToCart ? (
                <>
                  <FaCheck className="mr-2" /> Added to Cart!
                </>
              ) : (
                <>
                  <FaShoppingCart className="mr-2" /> Add to Cart
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;