import { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const ProductContext = createContext();

export const useProducts = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const API_BASE = 'https://fakestoreapi.com/products';

  // Fetch all products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_BASE);
      setProducts(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch products');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch single product
  const fetchProductById = async (id) => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE}/${id}`);
      return response.data;
    } catch (err) {
      setError('Failed to fetch product');
      console.error('Error fetching product:', err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Create product
  const createProduct = async (productData) => {
    try {
      setLoading(true);
      const newProduct = {
        ...productData,
        id: products.length + 21, // Start from higher number to avoid conflicts with API ids
        rating: { rate: 0, count: 0 }
      };
      setProducts([newProduct, ...products]);
      setIsCreateModalOpen(false);
      return newProduct;
    } catch (err) {
      setError('Failed to create product');
      console.error('Error creating product:', err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Update product
  const updateProduct = async (id, productData) => {
    try {
      setLoading(true);
      const updatedProducts = products.map(product =>
        product.id === id ? { ...product, ...productData } : product
      );
      setProducts(updatedProducts);
      setEditingProduct(null);
      return true;
    } catch (err) {
      setError('Failed to update product');
      console.error('Error updating product:', err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Delete product
  const deleteProduct = async (id) => {
    try {
      setLoading(true);
      const filteredProducts = products.filter(product => product.id !== id);
      setProducts(filteredProducts);
      return true;
    } catch (err) {
      setError('Failed to delete product');
      console.error('Error deleting product:', err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Open create modal
  const openCreateModal = () => {
    setIsCreateModalOpen(true);
  };

  // Close create modal
  const closeCreateModal = () => {
    setIsCreateModalOpen(false);
  };

  // Open edit modal
  const openEditModal = (product) => {
    setEditingProduct(product);
  };

  // Close edit modal
  const closeEditModal = () => {
    setEditingProduct(null);
  };

  // Cart functions
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Initialize
  useEffect(() => {
    fetchProducts();
  }, []);

  const value = {
    products,
    cart,
    loading,
    error,
    isCreateModalOpen,
    editingProduct,
    fetchProducts,
    fetchProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    openCreateModal,
    closeCreateModal,
    openEditModal,
    closeEditModal,
    addToCart,
    removeFromCart,
    clearCart,
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};