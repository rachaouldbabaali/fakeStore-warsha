// EditProduct.jsx
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useProducts } from '../context/ProductContext';
import ProductForm from '../components/ProductForm';
import LoadingSpinner from '../components/LoadingSpinner';
import { Edit } from 'lucide-react';

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { fetchProductById, updateProduct } = useProducts();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      const data = await fetchProductById(id);
      setProduct(data);
      setLoading(false);
    };
    loadProduct();
  }, [id]);

  const handleSubmit = async (productData) => {
    const success = await updateProduct(parseInt(id), productData);
    if (success) {
      navigate('/products');
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!product) return <div className="text-center p-8">Product not found</div>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <Edit className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold text-secondary">Edit Product</h1>
        </div>
        <p className="text-gray-600">
          Update the product details below.
        </p>
      </div>
      
      <div className="card p-6">
        <ProductForm 
          product={product} 
          onSubmit={handleSubmit}
          onCancel={() => navigate('/products')}
        />
      </div>
    </div>
  );
};

export default EditProduct;