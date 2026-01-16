import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { ShoppingCart, Menu, X, Search, PlusCircle } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cart, openCreateModal } = useProducts();

  const cartItemCount = cart.length;

  return (
    <nav className="bg-gradient-to-r from-primary to-blue-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <ShoppingCart className="h-8 w-8" />
            <span className="text-2xl font-bold tracking-tight">ShopEase</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="hover:text-accent transition duration-300 font-medium">
              Home
            </Link>
            <Link to="/products" className="hover:text-accent transition duration-300 font-medium">
              Products
            </Link>
            
            {/* Create Product Button */}
            <button
              onClick={openCreateModal}
              className="flex items-center space-x-2 bg-accent hover:bg-orange-700 px-4 py-2 rounded-lg transition duration-300"
            >
              <PlusCircle className="h-5 w-5" />
              <span>Create Product</span>
            </button>
            
            {/* Search Bar */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="pl-10 pr-4 py-2 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-accent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
            </div>

            {/* Cart Icon */}
            <Link to="/cart" className="relative hover:text-accent transition duration-300">
              <ShoppingCart className="h-6 w-6" />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                  {cartItemCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-blue-500 animate-fade-in">
            <div className="flex flex-col space-y-4">
              <Link
                to="/"
                className="hover:text-accent transition duration-300 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/products"
                className="hover:text-accent transition duration-300 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Products
              </Link>
              <button
                onClick={() => {
                  openCreateModal();
                  setIsMenuOpen(false);
                }}
                className="flex items-center space-x-2 bg-accent hover:bg-orange-700 px-4 py-2 rounded-lg transition duration-300 text-left"
              >
                <PlusCircle className="h-5 w-5" />
                <span>Create Product</span>
              </button>
              <Link
                to="/cart"
                className="flex items-center space-x-2 hover:text-accent transition duration-300 py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <ShoppingCart className="h-5 w-5" />
                <span>Cart ({cartItemCount})</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;