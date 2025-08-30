import React, { useState } from 'react';
import { Search, Filter, MapPin, Star, Plus, Edit, Trash2 } from 'lucide-react';
import { UserData } from '../firebase/auth';

interface MarketplaceProps {
  isLoggedIn: boolean;
  user: UserData | null;
  onLogin: () => void;
}

const Marketplace: React.FC<MarketplaceProps> = ({ isLoggedIn, user, onLogin }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: '',
    price: '',
    unit: '',
    description: ''
  });
  const [favorites, setFavorites] = useState<number[]>([]);

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'vegetables', name: 'Vegetables' },
    { id: 'fruits', name: 'Fruits' },
    { id: 'grains', name: 'Grains' },
    { id: 'tubers', name: 'Tubers' },
    { id: 'livestock', name: 'Livestock' }
  ];

  const products = [
    {
      id: 1,
      name: 'Fresh Tomatoes',
      farmer: 'Kwame Asante',
      location: 'Kumasi, Ashanti',
      price: 'GH₵ 8.50',
      unit: 'per kg',
      image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'vegetables',
      rating: 4.8,
      inStock: true,
      description: 'Fresh, organic tomatoes harvested this morning.'
    },
    {
      id: 2,
      name: 'Cocoa Beans',
      farmer: 'Akosua Mensah',
      location: 'Takoradi, Western',
      price: 'GH₵ 12.00',
      unit: 'per kg',
      image: 'https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'grains',
      rating: 4.9,
      inStock: true,
      description: 'Premium quality cocoa beans, properly fermented and dried.'
    },
    {
      id: 3,
      name: 'Plantain',
      farmer: 'Emmanuel Osei',
      location: 'Cape Coast, Central',
      price: 'GH₵ 15.00',
      unit: 'per bunch',
      image: 'https://images.pexels.com/photos/2238309/pexels-photo-2238309.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'fruits',
      rating: 4.7,
      inStock: true,
      description: 'Sweet, ripe plantains perfect for cooking.'
    },
    {
      id: 4,
      name: 'Yam',
      farmer: 'Grace Adjei',
      location: 'Tamale, Northern',
      price: 'GH₵ 25.00',
      unit: 'per tuber',
      image: 'https://images.pexels.com/photos/7129717/pexels-photo-7129717.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'tubers',
      rating: 4.6,
      inStock: false,
      description: 'Large, fresh yam tubers from Northern Ghana.'
    },
    {
      id: 5,
      name: 'Pineapple',
      farmer: 'Joseph Ankrah',
      location: 'Ho, Volta',
      price: 'GH₵ 6.00',
      unit: 'each',
      image: 'https://images.pexels.com/photos/947879/pexels-photo-947879.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'fruits',
      rating: 4.8,
      inStock: true,
      description: 'Sweet, juicy pineapples grown in Volta Region.'
    },
    {
      id: 6,
      name: 'Maize',
      farmer: 'Mary Boateng',
      location: 'Sunyani, Brong-Ahafo',
      price: 'GH₵ 4.50',
      unit: 'per kg',
      image: 'https://images.pexels.com/photos/547263/pexels-photo-547263.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'grains',
      rating: 4.5,
      inStock: true,
      description: 'Dried maize kernels, perfect for processing.'
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.farmer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewProduct(prev => ({ ...prev, [name]: value }));
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Product added successfully! This would connect to your backend in a real application.');
    setShowAddProduct(false);
    setNewProduct({
      name: '',
      category: '',
      price: '',
      unit: '',
      description: ''
    });
  };

  const handleContactFarmer = (productId: number) => {
    alert(`Contacting farmer for product #${productId}. This would open a chat/message interface.`);
  };

  const handleToggleFavorite = (productId: number) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const handleEditProduct = (productId: number) => {
    alert(`Editing product #${productId}. This would open an edit form.`);
  };

  const handleDeleteProduct = (productId: number) => {
    if (confirm('Are you sure you want to delete this product?')) {
      alert(`Product #${productId} deleted. This would remove it from the database.`);
    }
  };

  if (!isLoggedIn) {
    return (
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-xl shadow-md p-12">
            <div className="mb-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Access Our Marketplace
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Please sign in to browse products, connect with farmers, and start trading.
              </p>
              <button 
                onClick={onLogin}
                className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-green-700 transition-colors"
              >
                Sign In to Continue
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 lg:py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Marketplace
            </h1>
            <p className="text-lg text-gray-600">
              {user?.type === 'farmer' 
                ? 'Manage your products and connect with buyers'
                : 'Browse fresh products from verified farmers'
              }
            </p>
          </div>
          
          {user?.type === 'farmer' && (
            <button
              onClick={() => setShowAddProduct(!showAddProduct)}
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center space-x-2 mt-4 lg:mt-0"
            >
              <Plus className="h-5 w-5" />
              <span>Add Product</span>
            </button>
          )}
        </div>

        {/* Add Product Form */}
        {showAddProduct && user?.type === 'farmer' && (
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Add New Product</h3>
            <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Product Name"
                value={newProduct.name}
                onChange={handleInputChange}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
              <select 
                name="category"
                value={newProduct.category}
                onChange={handleInputChange}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              >
                <option value="">Select Category</option>
                {categories.slice(1).map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                name="price"
                placeholder="Price (GH₵)"
                value={newProduct.price}
                onChange={handleInputChange}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
              <input
                type="text"
                name="unit"
                placeholder="Unit (per kg, each, etc.)"
                value={newProduct.unit}
                onChange={handleInputChange}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
              <textarea
                name="description"
                placeholder="Product Description"
                rows={3}
                value={newProduct.description}
                onChange={handleInputChange}
                className="md:col-span-2 border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              ></textarea>
              <div className="md:col-span-2 flex space-x-4">
                <button 
                  type="submit"
                  className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
                >
                  Add Product
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddProduct(false)}
                  className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products or farmers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent min-w-[180px]"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden">
              {/* Product Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {product.name}
                  </h3>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    product.inStock
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </div>
                </div>

                <div className="flex items-center space-x-1 mb-2">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-gray-600">{product.rating}</span>
                </div>

                <p className="text-gray-600 text-sm mb-3">{product.description}</p>

                <div className="flex items-center space-x-1 mb-3 text-sm text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span>{product.location}</span>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-2xl font-bold text-green-600">{product.price}</span>
                    <span className="text-gray-600 ml-1">{product.unit}</span>
                  </div>
                  <span className="text-sm text-gray-600">by {product.farmer}</span>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  {user?.type === 'buyer' ? (
                    <>
                      <button 
                        onClick={() => handleContactFarmer(product.id)}
                        className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                        disabled={!product.inStock}
                      >
                        Contact Farmer
                      </button>
                      <button 
                        onClick={() => handleToggleFavorite(product.id)}
                        className={`py-2 px-3 rounded-lg transition-colors ${
                          favorites.includes(product.id)
                            ? 'bg-red-100 text-red-600 hover:bg-red-200'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {favorites.includes(product.id) ? '❤️' : '🤍'}
                      </button>
                    </>
                  ) : (
                    <>
                      <button 
                        onClick={() => handleEditProduct(product.id)}
                        className="flex items-center justify-center bg-blue-100 text-blue-700 py-2 px-3 rounded-lg hover:bg-blue-200 transition-colors"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteProduct(product.id)}
                        className="flex items-center justify-center bg-red-100 text-red-700 py-2 px-3 rounded-lg hover:bg-red-200 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-gray-400" />
            </div>
            <p className="text-lg text-gray-600">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Marketplace;