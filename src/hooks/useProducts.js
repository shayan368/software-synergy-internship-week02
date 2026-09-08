import { useState, useEffect } from 'react';
import initialProducts from '../data/products';

export function useProducts() {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('products');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse products from local storage", e);
      }
    }
    return initialProducts;
  });

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  const addProduct = (product) => {
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    const newProduct = { ...product, id: newId };
    setProducts([...products, newProduct]);
  };

  const updateProduct = (id, updatedFields) => {
    setProducts(products.map(p => (p.id === id ? { ...p, ...updatedFields } : p)));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const deleteMultipleProducts = (ids) => {
    setProducts(products.filter(p => !ids.includes(p.id)));
  };

  return {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    deleteMultipleProducts
  };
}
