import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaTrash, FaShoppingBag, FaArrowRight } from 'react-icons/fa';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, total, clearCart } = useCart();

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">Your Shopping Cart</h1>
      {cart.length === 0 ? (
        <div className="text-center py-12">
          <FaShoppingBag className="text-6xl text-gray-300 mx-auto mb-4" />
          <p className="text-xl text-gray-600 mb-4">Your cart is empty</p>
          <Link to="/products" className="bg-blue-500 hover:bg-blue-600 text-white py-3 px-6 rounded-lg inline-flex items-center transition-colors">
            <FaShoppingBag className="mr-2" /> Start Shopping
          </Link>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            {cart.map(item => (
              <div key={item.id} className="flex items-center justify-between border-b py-4 last:border-b-0">
                <div className="flex items-center">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded mr-4" />
                  <div>
                    <h2 className="text-xl font-semibold text-gray-800">{item.name}</h2>
                    <p className="text-gray-600">${item.price} each</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                    className="w-20 p-2 border rounded text-center"
                  />
                  <span className="text-lg font-semibold text-gray-800">${(item.price * item.quantity).toFixed(2)}</span>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 transition-colors">
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <span className="text-2xl font-bold text-gray-800">Total: ${total.toFixed(2)}</span>
              <button onClick={clearCart} className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded transition-colors">
                Clear Cart
              </button>
            </div>
            <div className="flex justify-end">
              <Link to="/checkout" className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white py-3 px-8 rounded-lg inline-flex items-center transition-all duration-300 transform hover:scale-105">
                Proceed to Checkout <FaArrowRight className="ml-2" />
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;