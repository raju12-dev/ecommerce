import React, { createContext, useContext, useState, useEffect } from 'react';

const ProductContext = createContext();

export const useProducts = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Mock products
    const mockProducts = [
      { id: 1, name: 'Wireless Headphones', price: 50, stock: 100, description: 'High-quality wireless headphones with noise cancellation.', image: 'https://picsum.photos/300/200?random=1' },
      { id: 2, name: 'Smartphone Case', price: 15, stock: 200, description: 'Durable case for smartphones.', image: 'https://picsum.photos/300/200?random=2' },
      { id: 3, name: 'Laptop Stand', price: 30, stock: 75, description: 'Adjustable stand for laptops.', image: 'https://picsum.photos/300/200?random=3' },
      { id: 4, name: 'USB Cable', price: 5, stock: 500, description: 'Fast charging USB cable.', image: 'https://picsum.photos/300/200?random=4' },
      { id: 5, name: 'Bluetooth Speaker', price: 40, stock: 150, description: 'Portable Bluetooth speaker.', image: 'https://picsum.photos/300/200?random=5' },
    ];
    setProducts(mockProducts);
  }, []);

  const addProduct = (product) => {
    setProducts([...products, { ...product, id: Date.now() }]);
  };

  const updateProduct = (id, updatedProduct) => {
    setProducts(products.map(p => p.id === id ? { ...p, ...updatedProduct } : p));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductContext.Provider>
  );
};