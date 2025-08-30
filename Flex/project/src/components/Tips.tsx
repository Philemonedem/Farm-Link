import React, { useState } from 'react';
import { BookOpen, Calendar, User, Clock, Tag, Search } from 'lucide-react';

const Tips: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Tips' },
    { id: 'planting', name: 'Planting' },
    { id: 'harvesting', name: 'Harvesting' },
    { id: 'pest-control', name: 'Pest Control' },
    { id: 'irrigation', name: 'Irrigation' },
    { id: 'marketing', name: 'Marketing' },
    { id: 'storage', name: 'Storage' }
  ];

  const tips = [
    {
      id: 1,
      title: 'Best Practices for Cocoa Farming in Ghana',
      excerpt: 'Learn the essential techniques for growing high-quality cocoa beans that meet international standards.',
      author: 'Dr. Samuel Adjei',
      date: '2024-01-15',
      readTime: '8 min read',
      category: 'planting',
      image: 'https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg?auto=compress&cs=tinysrgb&w=400',
      featured: true,
      content: 'Cocoa farming requires careful attention to soil preparation, proper spacing, and timely harvesting. Start by selecting disease-resistant varieties and ensure proper drainage in your plantation.'
    },
    {
      id: 2,
      title: 'Organic Pest Control for Tomatoes',
      excerpt: 'Natural methods to protect your tomato crops from common pests without harmful chemicals.',
      author: 'Akosua Mensah',
      date: '2024-01-10',
      readTime: '5 min read',
      category: 'pest-control',
      image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=400',
      featured: false,
      content: 'Use companion planting with basil and marigolds to naturally repel harmful insects. Neem oil spray is also effective against aphids and whiteflies.'
    },
    {
      id: 3,
      title: 'Maximizing Maize Yield per Acre',
      excerpt: 'Proven strategies to increase your maize production and boost your farm income.',
      author: 'Emmanuel Osei',
      date: '2024-01-08',
      readTime: '6 min read',
      category: 'planting',
      image: 'https://images.pexels.com/photos/547263/pexels-photo-547263.jpeg?auto=compress&cs=tinysrgb&w=400',
      featured: true,
      content: 'Focus on soil testing, proper fertilizer application, and optimal plant spacing. Use hybrid varieties suited to your local climate conditions.'
    },
    {
      id: 4,
      title: 'Efficient Water Management for Dry Season',
      excerpt: 'Smart irrigation techniques to maintain crop health during Ghana\'s dry season.',
      author: 'Grace Adjei',
      date: '2024-01-05',
      readTime: '7 min read',
      category: 'irrigation',
      image: 'https://images.pexels.com/photos/1112080/pexels-photo-1112080.jpeg?auto=compress&cs=tinysrgb&w=400',
      featured: false,
      content: 'Implement drip irrigation systems and mulching to conserve water. Schedule watering during early morning or late evening to minimize evaporation.'
    },
    {
      id: 5,
      title: 'Post-Harvest Storage Best Practices',
      excerpt: 'Proper storage techniques to minimize crop losses and maintain quality.',
      author: 'Joseph Ankrah',
      date: '2024-01-03',
      readTime: '4 min read',
      category: 'storage',
      image: 'https://images.pexels.com/photos/1024402/pexels-photo-1024402.jpeg?auto=compress&cs=tinysrgb&w=400',
      featured: false,
      content: 'Ensure crops are properly dried before storage. Use appropriate containers and maintain optimal temperature and humidity levels.'
    },
    {
      id: 6,
      title: 'Direct-to-Market Selling Strategies',
      excerpt: 'How to sell your produce directly to consumers and increase your profit margins.',
      author: 'Mary Boateng',
      date: '2024-01-01',
      readTime: '9 min read',
      category: 'marketing',
      image: 'https://images.pexels.com/photos/1300972/pexels-photo-1300972.jpeg?auto=compress&cs=tinysrgb&w=400',
      featured: false,
      content: 'Build relationships with local restaurants, schools, and markets. Use social media to promote your products and establish a reliable delivery schedule.'
    }
  ];

  const filteredTips = tips.filter(tip => {
    const matchesSearch = tip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tip.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || tip.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredTips = filteredTips.filter(tip => tip.featured);
  const regularTips = filteredTips.filter(tip => !tip.featured);

  return (
    <section className="py-8 lg:py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Farming Tips & Guides
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Expert advice and proven techniques to help you succeed in Ghana's agricultural sector
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search tips and guides..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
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

        {/* Featured Tips */}
        {featuredTips.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <BookOpen className="h-6 w-6 text-green-600 mr-2" />
              Featured Tips
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredTips.map(tip => (
                <article key={tip.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden">
                  <div className="md:flex">
                    <div className="md:w-1/2">
                      <img
                        src={tip.image}
                        alt={tip.title}
                        className="w-full h-48 md:h-full object-cover"
                      />
                    </div>
                    <div className="md:w-1/2 p-6">
                      <div className="flex items-center space-x-2 mb-3">
                        <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full">
                          Featured
                        </span>
                        <span className="text-xs text-gray-600 capitalize">
                          {tip.category.replace('-', ' ')}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                        {tip.title}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {tip.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <User className="h-4 w-4" />
                            <span>{tip.author}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{new Date(tip.date).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{tip.readTime}</span>
                        </div>
                      </div>
                      <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
                        Read Full Article
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Regular Tips Grid */}
        {regularTips.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              All Tips & Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularTips.map(tip => (
                <article key={tip.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden">
                  <div className="h-48 overflow-hidden">
                    <img
                      src={tip.image}
                      alt={tip.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full capitalize">
                        {tip.category.replace('-', ' ')}
                      </span>
                      <div className="flex items-center space-x-1 text-xs text-gray-500">
                        <Clock className="h-3 w-3" />
                        <span>{tip.readTime}</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2">
                      {tip.title}
                    </h3>
                    <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                      {tip.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                      <div className="flex items-center space-x-1">
                        <User className="h-3 w-3" />
                        <span>{tip.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(tip.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
                      Read Article
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {filteredTips.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="h-8 w-8 text-gray-400" />
            </div>
            <p className="text-lg text-gray-600">No tips found matching your criteria.</p>
          </div>
        )}

        {/* Newsletter Signup */}
        <div className="mt-16 bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Get Weekly Farming Tips
          </h3>
          <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and receive the latest agricultural tips, market updates, and farming guides directly in your inbox.
          </p>
          <div className="flex flex-col md:flex-row max-w-md mx-auto space-y-4 md:space-y-0 md:space-x-4">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-green-300"
            />
            <button className="bg-white text-green-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tips;