import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProductProvider, useProducts } from './context/ProductContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ProductForm from './components/ProductForm';
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import ProductDetails from './pages/ProductDetails';

function AppContent() {
  const { 
    isCreateModalOpen, 
    editingProduct, 
    createProduct, 
    updateProduct,
    closeCreateModal,
    closeEditModal 
  } = useProducts();

  const handleCreateSubmit = async (productData) => {
    await createProduct(productData);
  };

  const handleEditSubmit = async (productData) => {
    await updateProduct(editingProduct.id, productData);
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        < login  /> 
        <products />
      </div>

      {/* Create Product Modal */}
      <ProductForm
        isOpen={isCreateModalOpen}
        onClose={closeCreateModal}
        onSubmit={handleCreateSubmit}
      />

      {/* Edit Product Modal */}
      <ProductForm
        isOpen={!!editingProduct}
        product={editingProduct}
        onClose={closeEditModal}
        onSubmit={handleEditSubmit}
      />
    </>
  );
}

function App() {
  return (
    <ProductProvider>
      <Router>
        <AppContent />
      </Router>
    </ProductProvider>
  );
}

export default App;