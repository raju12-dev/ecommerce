import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaCreditCard } from 'react-icons/fa';

const Checkout = () => {
  const { cart, total, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    // Mock checkout
    alert('Order placed successfully!');
    clearCart();
    navigate('/');
  };

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <FaCreditCard className="text-6xl text-blue-500 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-800">Checkout</h1>
        </div>
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Order Summary</h2>
          <div className="space-y-4">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between items-center border-b pb-4">
                <div className="flex items-center">
                  <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded mr-4" />
                  <div>
                    <h3 className="font-semibold text-gray-800">{item.name}</h3>
                    <p className="text-gray-600">Qty: {item.quantity}</p>
                  </div>
                </div>
                <span className="font-semibold text-gray-800">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-4 mt-4">
            <div className="flex justify-between items-center text-xl font-bold text-gray-800">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
        <button
          onClick={handleCheckout}
          className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white py-4 px-6 rounded-lg text-lg font-semibold flex items-center justify-center transition-all duration-300 transform hover:scale-105"
        >
          <FaCheckCircle className="mr-2" /> Place Order
        </button>
      </div>
    </div>
  );
};

export default Checkout;