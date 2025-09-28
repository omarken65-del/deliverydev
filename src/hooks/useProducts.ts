import { useState, useEffect } from 'react';
import { Product } from '@/types/product';
import { products as defaultProducts } from '@/data/products';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Initialize products in localStorage if not exists
    const storedProducts = localStorage.getItem('riofish_products');
    if (!storedProducts) {
      localStorage.setItem('riofish_products', JSON.stringify(defaultProducts));
      setProducts(defaultProducts);
    } else {
      setProducts(JSON.parse(storedProducts));
    }
  }, []);

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString()
    };
    const updatedProducts = [...products, newProduct];
    setProducts(updatedProducts);
    localStorage.setItem('riofish_products', JSON.stringify(updatedProducts));
    return newProduct;
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    const updatedProducts = products.map(product =>
      product.id === id ? { ...product, ...updates } : product
    );
    setProducts(updatedProducts);
    localStorage.setItem('riofish_products', JSON.stringify(updatedProducts));
  };

  const deleteProduct = (id: string) => {
    const updatedProducts = products.filter(product => product.id !== id);
    setProducts(updatedProducts);
    localStorage.setItem('riofish_products', JSON.stringify(updatedProducts));
  };

  return {
    products,
    addProduct,
    updateProduct,
    deleteProduct
  };
};