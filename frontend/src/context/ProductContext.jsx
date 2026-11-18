import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_PRODUCTS, CATEGORIES } from '../data/mockData';

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('agri_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [categories] = useState(CATEGORIES);

  useEffect(() => {
    localStorage.setItem('agri_products', JSON.stringify(products));
  }, [products]);

  const addProduct = (newProduct) => {
    const product = {
      ...newProduct,
      id: Date.now(),
      status: 'available',
      rating: 5.0,
      reviewsCount: 0,
      image: newProduct.image || 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
      price: parseFloat(newProduct.price),
      stock: parseFloat(newProduct.stock),
      minOrder: parseFloat(newProduct.minOrder || 1)
    };
    setProducts(prev => [product, ...prev]);
    return product;
  };

  const updateProduct = (id, updatedFields) => {
    setProducts(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updatedFields } : item))
    );
  };

  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(item => item.id !== id));
  };

  const toggleStatus = (id) => {
    setProducts(prev =>
      prev.map(item => {
        if (item.id === id) {
          const nextStatus = item.status === 'available' ? 'sold_out' : 'available';
          return { ...item, status: nextStatus };
        }
        return item;
      })
    );
  };

  const getProductById = (id) => {
    return products.find(p => p.id === parseInt(id, 10));
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        categories,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleStatus,
        getProductById
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
