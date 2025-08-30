import React from 'react';
import { Users, ShoppingCart, BookOpen, Shield, TrendingUp, MapPin } from 'lucide-react';

interface FeaturesProps {
  onJoinCommunity: () => void;
}

const Features: React.FC<FeaturesProps> = ({ onJoinCommunity }) => {
  const features = [
    {
      icon: Users,
      title: 'Connect Directly',
      description: 'Link farmers directly with buyers, eliminating middlemen and increasing profits for producers.',
      image: 'https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      icon: ShoppingCart,
      title: 'Easy Marketplace',
      description: 'Browse and purchase fresh agricultural products with transparent pricing and quality assurance.',
      image: 'https://images.pexels.com/photos/1300972/pexels-photo-1300972.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      icon: BookOpen,
      title: 'Farming Tips',
      description: 'Access expert agricultural advice, seasonal guides, and best practices for sustainable farming.',
      image: 'https://images.pexels.com/photos/1112080/pexels-photo-1112080.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      icon: Shield,
      title: 'Verified Users',
      description: 'All farmers and buyers are verified to ensure safe and reliable transactions for everyone.',
      image: 'https://images.pexels.com/photos/1024402/pexels-photo-1024402.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      icon: TrendingUp,
      title: 'Price Insights',
      description: 'Get real-time market prices and trends to make informed buying and selling decisions.',
      image: 'https://images.pexels.com/photos/906052/pexels-photo-906052.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      icon: MapPin,
      title: 'Local Focus',
      description: 'Find farmers and buyers in your region to reduce transportation costs and support local economy.',
      image: 'https://images.pexels.com/photos/1595108/pexels-photo-1595108.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose FarmLink GH?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Empowering Ghana's agricultural sector through technology, education, and direct connections
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="group">
                <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-green-200">
                  {/* Image */}
                  <div className="h-48 overflow-hidden">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="bg-green-100 p-2 rounded-lg group-hover:bg-green-200 transition-colors">
                        <IconComponent className="h-6 w-6 text-green-600" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {feature.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to Transform Ghana's Agriculture?
            </h3>
            <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of farmers and buyers who are already benefiting from our platform
            </p>
            <button 
              onClick={onJoinCommunity}
              className="bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-medium hover:bg-gray-50 transition-colors shadow-lg"
            >
              Join Our Community
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;