import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { ShoppingBag, Star, Truck, Shield, TrendingUp } from 'lucide-react';

const Home = () => {
  const { products } = useProducts();
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="p-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-blue-600 rounded-2xl p-8 text-white mb-8">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome to ShopEase
          </h1>
          <p className="text-lg mb-6 opacity-90">
            Discover amazing products at incredible prices. Your one-stop shop for all your needs.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 bg-accent hover:bg-orange-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
          >
            <ShoppingBag className="h-5 w-5" />
            <span>Shop Now</span>
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="card p-6 text-center">
          <Truck className="h-10 w-10 text-primary mx-auto mb-4" />
          <h3 className="font-bold text-lg mb-2">Free Shipping</h3>
          <p className="text-gray-600">On orders over $50</p>
        </div>
        <div className="card p-6 text-center">
          <Shield className="h-10 w-10 text-primary mx-auto mb-4" />
          <h3 className="font-bold text-lg mb-2">Secure Payment</h3>
          <p className="text-gray-600">100% secure transactions</p>
        </div>
        <div className="card p-6 text-center">
          <Star className="h-10 w-10 text-primary mx-auto mb-4" />
          <h3 className="font-bold text-lg mb-2">Best Quality</h3>
          <p className="text-gray-600">Quality guaranteed</p>
        </div>
        <div className="card p-6 text-center">
          <TrendingUp className="h-10 w-10 text-primary mx-auto mb-4" />
          <h3 className="font-bold text-lg mb-2">24/7 Support</h3>
          <p className="text-gray-600">Dedicated support</p>
        </div>
      </div>

      {/* Featured Products */}
      <div className="mb-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-secondary">Featured Products</h2>
          <Link
            to="/products"
            className="text-primary hover:text-blue-700 font-semibold transition duration-300"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="card p-4 hover:shadow-xl transition duration-300"
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-48 object-contain mb-4"
              />
              <h3 className="font-semibold text-sm line-clamp-2 mb-2">
                {product.title}
              </h3>
              <div className="flex justify-between items-center">
                <span className="font-bold text-primary">${product.price}</span>
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="ml-1 text-sm">{product.rating.rate}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;