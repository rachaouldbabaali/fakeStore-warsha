import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { ShoppingCart, Eye, Edit, Trash2, Star } from 'lucide-react';
import { useState } from 'react';

const ProductCard = ({ product }) => {
  const { addToCart, deleteProduct, openEditModal } = useProducts();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  const handleEdit = (e) => {
    e.preventDefault();
    openEditModal(product);
  };

  const handleDelete = async (e) => {
    e.preventDefault();
    if (window.confirm('Are you sure you want to delete this product?')) {
      setIsDeleting(true);
      await deleteProduct(product.id);
      setIsDeleting(false);
    }
  };

  return (
    <div className="card overflow-hidden group">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-56 object-contain p-4 bg-white group-hover:scale-110 transition duration-500"
        />
        <div className="absolute top-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition duration-300">
          <button
            onClick={handleAddToCart}
            className="bg-primary text-white p-2 rounded-full shadow-lg hover:bg-blue-700 transition duration-300"
            title="Add to cart"
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
          <Link
            to={`/product/${product.id}`}
            className="bg-secondary text-white p-2 rounded-full shadow-lg hover:bg-slate-800 transition duration-300"
            title="View details"
          >
            <Eye className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <span className="bg-blue-100 text-primary text-xs font-semibold px-2 py-1 rounded">
            {product.category}
          </span>
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="ml-1 text-sm font-semibold">
              {product.rating.rate}
            </span>
          </div>
        </div>

        <h3 className="font-bold text-lg mb-2 line-clamp-2 h-14">
          {product.title}
        </h3>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2 h-10">
          {product.description}
        </p>

        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-primary">
            ${product.price}
          </span>
          <div className="flex space-x-2">
            <button
              onClick={handleEdit}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition duration-300"
              title="Edit"
            >
              <Edit className="h-4 w-4" />
            </button>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition duration-300 disabled:opacity-50"
              title="Delete"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        <button
          onClick={handleAddToCart}
          className="btn-primary w-full mt-4 flex items-center justify-center space-x-2"
        >
          <ShoppingCart className="h-4 w-4" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;