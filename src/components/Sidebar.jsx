import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { 
  Home, 
  ShoppingBag, 
  PlusCircle, 
  Star, 
  Tag, 
  Filter,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { openCreateModal } = useProducts();

  const categories = [
    { id: 'all', name: 'All Products', icon: <ShoppingBag className="h-5 w-5" /> },
    { id: 'electronics', name: 'Electronics', icon: <Tag className="h-5 w-5" /> },
    { id: 'jewelery', name: 'Jewelery', icon: <Star className="h-5 w-5" /> },
    { id: "men's clothing", name: "Men's Clothing", icon: <Tag className="h-5 w-5" /> },
    { id: "women's clothing", name: "Women's Clothing", icon: <Tag className="h-5 w-5" /> },
  ];

  return (
    <aside className={`h-[calc(100vh-4rem)] bg-white shadow-lg transition-all duration-300 ${
      isCollapsed ? 'w-20' : 'w-64'
    }`}>
      <div className="p-4 h-full flex flex-col">
        {/* Toggle Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="self-end mb-4 p-2 rounded-full hover:bg-gray-100 transition duration-300"
        >
          {isCollapsed ? (
            <ChevronRight className="h-5 w-5 text-gray-600" />
          ) : (
            <ChevronLeft className="h-5 w-5 text-gray-600" />
          )}
        </button>

        {/* Navigation Links */}
        <nav className="space-y-2 flex-1">
          <Link
            to="/"
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-white transition duration-300 group"
          >
            <Home className="h-5 w-5" />
            {!isCollapsed && <span>Dashboard</span>}
          </Link>

          <Link
            to="/products"
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-white transition duration-300 group"
          >
            <ShoppingBag className="h-5 w-5" />
            {!isCollapsed && <span>Products</span>}
          </Link>

          {/* Create Product Button */}
          <button
            onClick={openCreateModal}
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-white transition duration-300 group w-full"
          >
            <PlusCircle className="h-5 w-5" />
            {!isCollapsed && <span>Create Product</span>}
          </button>
        </nav>

        {/* Categories Section */}
        {!isCollapsed && (
          <div className="mt-8 border-t pt-4">
            <h3 className="font-semibold text-gray-600 mb-3 flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Categories
            </h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-3 w-full p-2 rounded-lg transition duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-primary text-white'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  {category.icon}
                  <span>{category.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Collapsed Categories */}
        {isCollapsed && (
          <div className="mt-8 space-y-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className="p-2 rounded-lg hover:bg-gray-100 transition duration-300"
                title={category.name}
              >
                {category.icon}
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;