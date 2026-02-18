import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import { FaEdit, FaSave, FaTimes } from 'react-icons/fa';

const Inventory = () => {
  const { products, updateProduct } = useProducts();
  const [editing, setEditing] = useState(null);
  const [newStock, setNewStock] = useState('');

  const handleEdit = (product) => {
    setEditing(product.id);
    setNewStock(product.stock);
  };

  const handleSave = (productId) => {
    updateProduct(productId, { stock: parseInt(newStock) });
    setEditing(null);
    setNewStock('');
  };

  const handleCancel = () => {
    setEditing(null);
    setNewStock('');
  };

  return (
    <div className="container mx-auto p-4 max-w-6xl">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">Inventory Management</h1>
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">Product Inventory</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(product => (
            <div key={product.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <img src={product.image} alt={product.name} className="w-full h-32 object-cover rounded mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-800">{product.name}</h3>
              <p className="text-gray-600 mb-2 line-clamp-2">{product.description}</p>
              <div className="flex justify-between items-center mb-4">
                <span className="text-2xl font-bold text-green-600">${product.price}</span>
                {editing === product.id ? (
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      value={newStock}
                      onChange={(e) => setNewStock(e.target.value)}
                      className="w-20 p-2 border border-gray-300 rounded"
                      min="0"
                    />
                    <button onClick={() => handleSave(product.id)} className="bg-green-500 hover:bg-green-600 text-white p-2 rounded">
                      <FaSave />
                    </button>
                    <button onClick={handleCancel} className="bg-gray-500 hover:bg-gray-600 text-white p-2 rounded">
                      <FaTimes />
                    </button>
                  </div>
                ) : (
                  <span className="text-sm text-gray-500">Stock: {product.stock}</span>
                )}
              </div>
              {editing !== product.id && (
                <button onClick={() => handleEdit(product)} className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded flex items-center justify-center transition-colors">
                  <FaEdit className="mr-1" /> Update Stock
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Inventory;