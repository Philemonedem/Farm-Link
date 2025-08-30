import React, { useState } from 'react';
import { 
  BarChart3, 
  Package, 
  Users, 
  MessageSquare, 
  Settings, 
  Bell, 
  Search,
  Plus,
  TrendingUp,
  MapPin,
  Star,
  Eye,
  Edit,
  Trash2,
  Send,
  Phone,
  User,
  Lock,
  CreditCard,
  Shield,
  DollarSign
} from 'lucide-react';

import { UserData } from '../firebase/auth';

interface DashboardProps {
  user: UserData | null;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<number | null>(null);

  const sidebarItems = user?.type === 'farmer' ? [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'products', label: 'My Products', icon: Package },
    { id: 'orders', label: 'Orders', icon: Users },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'settings', label: 'Settings', icon: Settings }
  ] : [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'purchases', label: 'My Purchases', icon: Package },
    { id: 'favorites', label: 'Favorites', icon: Star },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const recentProducts = [
    {
      id: 1,
      name: 'Fresh Tomatoes',
      price: 'GH₵ 8.50/kg',
      stock: 150,
      orders: 12,
      status: 'active',
      image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=200',
      category: 'vegetables',
      description: 'Fresh, organic tomatoes harvested this morning.'
    },
    {
      id: 2,
      name: 'Cocoa Beans',
      price: 'GH₵ 12.00/kg',
      stock: 80,
      orders: 8,
      status: 'active',
      image: 'https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg?auto=compress&cs=tinysrgb&w=200',
      category: 'grains',
      description: 'Premium quality cocoa beans, properly fermented and dried.'
    },
    {
      id: 3,
      name: 'Plantain',
      price: 'GH₵ 15.00/bunch',
      stock: 0,
      orders: 5,
      status: 'out_of_stock',
      image: 'https://images.pexels.com/photos/2238309/pexels-photo-2238309.jpeg?auto=compress&cs=tinysrgb&w=200',
      category: 'fruits',
      description: 'Sweet, ripe plantains perfect for cooking.'
    },
    {
      id: 4,
      name: 'Yam',
      price: 'GH₵ 25.00/tuber',
      stock: 45,
      orders: 3,
      status: 'active',
      image: 'https://images.pexels.com/photos/7129717/pexels-photo-7129717.jpeg?auto=compress&cs=tinysrgb&w=200',
      category: 'tubers',
      description: 'Large, fresh yam tubers from Northern Ghana.'
    }
  ];

  const orders = [
    {
      id: 'ORD-001',
      buyer: 'Kofi Restaurant',
      product: 'Fresh Tomatoes',
      quantity: '25kg',
      amount: 'GH₵ 212.50',
      status: 'pending',
      date: '2024-01-15',
      phone: '+233 24 123 4567',
      location: 'Accra, Greater Accra'
    },
    {
      id: 'ORD-002',
      buyer: 'Accra Market',
      product: 'Cocoa Beans',
      quantity: '50kg',
      amount: 'GH₵ 600.00',
      status: 'completed',
      date: '2024-01-14',
      phone: '+233 20 987 6543',
      location: 'Accra Central Market'
    },
    {
      id: 'ORD-003',
      buyer: 'Local Store',
      product: 'Plantain',
      quantity: '10 bunches',
      amount: 'GH₵ 150.00',
      status: 'shipped',
      date: '2024-01-13',
      phone: '+233 26 555 1234',
      location: 'Kumasi, Ashanti'
    },
    {
      id: 'ORD-004',
      buyer: 'Fresh Foods Ltd',
      product: 'Yam',
      quantity: '20 tubers',
      amount: 'GH₵ 500.00',
      status: 'processing',
      date: '2024-01-12',
      phone: '+233 24 777 8888',
      location: 'Takoradi, Western'
    }
  ];

  const messages = [
    {
      id: 1,
      sender: 'Kofi Restaurant',
      subject: 'Bulk Order Inquiry',
      message: 'Hello, I\'m interested in placing a bulk order for tomatoes. Can you supply 100kg weekly?',
      time: '2 hours ago',
      unread: true,
      type: 'inquiry'
    },
    {
      id: 2,
      sender: 'Accra Market',
      subject: 'Payment Confirmation',
      message: 'Payment has been processed for order ORD-002. Thank you for the quality cocoa beans!',
      time: '1 day ago',
      unread: false,
      type: 'order'
    },
    {
      id: 3,
      sender: 'Local Store',
      subject: 'Delivery Update',
      message: 'The plantain order has been received. Everything looks great. Will order again next week.',
      time: '2 days ago',
      unread: false,
      type: 'feedback'
    },
    {
      id: 4,
      sender: 'Fresh Foods Ltd',
      subject: 'Quality Question',
      message: 'Can you provide more details about the yam variety? We need specific types for our customers.',
      time: '3 days ago',
      unread: true,
      type: 'inquiry'
    }
  ];

  const favorites = [
    {
      id: 1,
      farmer: 'Kwame Asante',
      product: 'Fresh Tomatoes',
      location: 'Kumasi, Ashanti',
      price: 'GH₵ 8.50/kg',
      rating: 4.8,
      image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=200'
    },
    {
      id: 2,
      farmer: 'Akosua Mensah',
      product: 'Cocoa Beans',
      location: 'Takoradi, Western',
      price: 'GH₵ 12.00/kg',
      rating: 4.9,
      image: 'https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg?auto=compress&cs=tinysrgb&w=200'
    }
  ];

  const purchases = [
    {
      id: 'PUR-001',
      farmer: 'Kwame Asante',
      product: 'Fresh Tomatoes',
      quantity: '15kg',
      amount: 'GH₵ 127.50',
      status: 'delivered',
      date: '2024-01-10',
      rating: 5
    },
    {
      id: 'PUR-002',
      farmer: 'Akosua Mensah',
      product: 'Cocoa Beans',
      quantity: '25kg',
      amount: 'GH₵ 300.00',
      status: 'shipped',
      date: '2024-01-08',
      rating: null
    }
  ];

  const stats = user?.type === 'farmer' ? [
    { label: 'Total Products', value: '12', change: '+2', icon: Package, color: 'bg-blue-500' },
    { label: 'Active Orders', value: '8', change: '+3', icon: Users, color: 'bg-green-500' },
    { label: 'Monthly Revenue', value: 'GH₵ 2,450', change: '+15%', icon: TrendingUp, color: 'bg-purple-500' },
    { label: 'Total Views', value: '1,234', change: '+8%', icon: Eye, color: 'bg-orange-500' }
  ] : [
    { label: 'Total Purchases', value: '24', change: '+4', icon: Package, color: 'bg-blue-500' },
    { label: 'Favorite Farmers', value: '6', change: '+1', icon: Star, color: 'bg-yellow-500' },
    { label: 'Monthly Spending', value: 'GH₵ 1,200', change: '-5%', icon: TrendingUp, color: 'bg-purple-500' },
    { label: 'Saved Items', value: '18', change: '+3', icon: Eye, color: 'bg-green-500' }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className={`text-sm mt-1 ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change} from last month
                  </p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <IconComponent className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Products/Purchases */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              {user?.type === 'farmer' ? 'Recent Products' : 'Recent Purchases'}
            </h3>
            <button 
              onClick={() => setActiveTab(user?.type === 'farmer' ? 'products' : 'purchases')}
              className="text-green-600 hover:text-green-700 text-sm font-medium"
            >
              View All
            </button>
          </div>
          <div className="space-y-4">
            {user?.type === 'farmer' ? (
              recentProducts.slice(0, 3).map((product) => (
                <div key={product.id} className="flex items-center space-x-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{product.name}</h4>
                    <p className="text-sm text-gray-600">{product.price}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{product.stock} in stock</p>
                    <p className="text-xs text-gray-600">{product.orders} orders</p>
                  </div>
                </div>
              ))
            ) : (
              purchases.slice(0, 3).map((purchase) => (
                <div key={purchase.id} className="flex items-center space-x-4">
                  <img
                    src="https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=200"
                    alt={purchase.product}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{purchase.product}</h4>
                    <p className="text-sm text-gray-600">from {purchase.farmer}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{purchase.amount}</p>
                    <p className="text-xs text-gray-600">{purchase.date}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Messages */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Messages</h3>
            <button 
              onClick={() => setActiveTab('messages')}
              className="text-green-600 hover:text-green-700 text-sm font-medium"
            >
              View All
            </button>
          </div>
          <div className="space-y-4">
            {messages.slice(0, 3).map((message) => (
              <div key={message.id} className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <MessageSquare className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-medium text-gray-900">{message.sender}</h4>
                    {message.unread && (
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 truncate">{message.subject}</p>
                  <p className="text-xs text-gray-500">{message.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">My Products</h2>
          <p className="text-gray-600">Manage your product listings</p>
        </div>
        <button
          onClick={() => setShowAddProduct(true)}
          className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Add Product Form */}
      {showAddProduct && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Add New Product</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Product Name"
              className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <select className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent">
              <option value="">Select Category</option>
              <option value="vegetables">Vegetables</option>
              <option value="fruits">Fruits</option>
              <option value="grains">Grains</option>
              <option value="tubers">Tubers</option>
            </select>
            <input
              type="text"
              placeholder="Price (GH₵)"
              className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Unit (per kg, each, etc.)"
              className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <input
              type="number"
              placeholder="Stock Quantity"
              className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Location"
              className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <textarea
              placeholder="Product Description"
              rows={3}
              className="md:col-span-2 border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            ></textarea>
            <div className="md:col-span-2 flex space-x-4">
              <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors">
                Add Product
              </button>
              <button
                onClick={() => setShowAddProduct(false)}
                className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
            <option>All Categories</option>
            <option>Vegetables</option>
            <option>Fruits</option>
            <option>Grains</option>
            <option>Tubers</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
            <option>All Status</option>
            <option>Active</option>
            <option>Out of Stock</option>
            <option>Draft</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recentProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="h-48 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  product.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {product.status === 'active' ? 'Active' : 'Out of Stock'}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-3">{product.description}</p>
              <div className="flex justify-between items-center mb-4">
                <span className="text-xl font-bold text-green-600">{product.price}</span>
                <span className="text-sm text-gray-600">{product.stock} in stock</span>
              </div>
              <div className="flex space-x-2">
                <button className="flex-1 bg-blue-100 text-blue-700 py-2 px-4 rounded-lg font-medium hover:bg-blue-200 transition-colors flex items-center justify-center space-x-1">
                  <Edit className="h-4 w-4" />
                  <span>Edit</span>
                </button>
                <button className="bg-red-100 text-red-700 py-2 px-4 rounded-lg font-medium hover:bg-red-200 transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderOrders = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Orders</h2>
          <p className="text-gray-600">Manage your incoming orders</p>
        </div>
        <div className="flex space-x-2">
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
            <option>All Orders</option>
            <option>Pending</option>
            <option>Processing</option>
            <option>Shipped</option>
            <option>Completed</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Order ID</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Buyer</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Product</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Quantity</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Amount</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Status</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="py-4 px-6 font-medium text-gray-900">{order.id}</td>
                  <td className="py-4 px-6">
                    <div>
                      <div className="font-medium text-gray-900">{order.buyer}</div>
                      <div className="text-sm text-gray-600">{order.location}</div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-900">{order.product}</td>
                  <td className="py-4 px-6 text-gray-900">{order.quantity}</td>
                  <td className="py-4 px-6 font-medium text-gray-900">{order.amount}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      order.status === 'completed' ? 'bg-green-100 text-green-800' :
                      order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      'bg-purple-100 text-purple-800'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <button className="text-green-600 hover:text-green-700">
                        <Phone className="h-4 w-4" />
                      </button>
                      <button className="text-blue-600 hover:text-blue-700">
                        <MessageSquare className="h-4 w-4" />
                      </button>
                      <button className="text-purple-600 hover:text-purple-700">
                        <Eye className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderPurchases = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">My Purchases</h2>
          <p className="text-gray-600">Track your purchase history</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {purchases.map((purchase) => (
          <div key={purchase.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center">
                  <Package className="h-8 w-8 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{purchase.product}</h3>
                  <p className="text-gray-600">from {purchase.farmer}</p>
                  <p className="text-sm text-gray-500">{purchase.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-gray-900">{purchase.amount}</p>
                <p className="text-gray-600">{purchase.quantity}</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${
                purchase.status === 'delivered' ? 'bg-green-100 text-green-800' :
                purchase.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {purchase.status}
              </span>
              
              <div className="flex items-center space-x-4">
                {purchase.rating ? (
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < purchase.rating! ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                    ))}
                  </div>
                ) : (
                  <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                    Rate Purchase
                  </button>
                )}
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
                  Reorder
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMessages = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Messages</h2>
          <p className="text-gray-600">Communicate with {user?.type === 'farmer' ? 'buyers' : 'farmers'}</p>
        </div>
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center space-x-2">
          <Plus className="h-5 w-5" />
          <span>New Message</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Messages List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search messages..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {messages.map((message) => (
                <div
                  key={message.id}
                  onClick={() => setSelectedMessage(message.id)}
                  className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                    selectedMessage === message.id ? 'bg-green-50 border-green-200' : ''
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-medium text-gray-900 truncate">{message.sender}</h4>
                        {message.unread && (
                          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 truncate">{message.subject}</p>
                      <p className="text-xs text-gray-500">{message.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Message Detail */}
        <div className="lg:col-span-2">
          {selectedMessage ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              {(() => {
                const message = messages.find(m => m.id === selectedMessage);
                return message ? (
                  <>
                    <div className="p-6 border-b border-gray-200">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                            <User className="h-6 w-6 text-green-600" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">{message.sender}</h3>
                            <p className="text-sm text-gray-600">{message.time}</p>
                          </div>
                        </div>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          message.type === 'inquiry' ? 'bg-blue-100 text-blue-800' :
                          message.type === 'order' ? 'bg-green-100 text-green-800' :
                          'bg-purple-100 text-purple-800'
                        }`}>
                          {message.type}
                        </span>
                      </div>
                      <h4 className="text-xl font-semibold text-gray-900 mb-2">{message.subject}</h4>
                    </div>
                    <div className="p-6">
                      <p className="text-gray-700 leading-relaxed mb-6">{message.message}</p>
                      <div className="border-t border-gray-200 pt-6">
                        <h5 className="font-medium text-gray-900 mb-3">Reply</h5>
                        <textarea
                          rows={4}
                          placeholder="Type your reply..."
                          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        ></textarea>
                        <div className="flex justify-end mt-4">
                          <button className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center space-x-2">
                            <Send className="h-4 w-4" />
                            <span>Send Reply</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                ) : null;
              })()}
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
              <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Message</h3>
              <p className="text-gray-600">Choose a message from the list to view its contents</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderFavorites = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Favorite Farmers</h2>
        <p className="text-gray-600">Your trusted suppliers</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favorites.map((favorite) => (
          <div key={favorite.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="h-48 overflow-hidden">
              <img
                src={favorite.image}
                alt={favorite.product}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{favorite.product}</h3>
                <button className="text-red-500 hover:text-red-600">
                  <Star className="h-5 w-5 fill-current" />
                </button>
              </div>
              <p className="text-gray-600 mb-2">by {favorite.farmer}</p>
              <div className="flex items-center space-x-1 mb-3">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">{favorite.location}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-green-600">{favorite.price}</span>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-gray-600">{favorite.rating}</span>
                </div>
              </div>
              <button className="w-full mt-4 bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors">
                Contact Farmer
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Analytics</h2>
        <p className="text-gray-600">Track your performance and insights</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">GH₵ 12,450</p>
              <p className="text-sm text-green-600">+22% from last month</p>
            </div>
            <div className="bg-green-500 p-3 rounded-lg">
              <DollarSign className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Orders This Month</p>
              <p className="text-2xl font-bold text-gray-900">48</p>
              <p className="text-sm text-green-600">+15% from last month</p>
            </div>
            <div className="bg-blue-500 p-3 rounded-lg">
              <Package className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Profile Views</p>
              <p className="text-2xl font-bold text-gray-900">2,341</p>
              <p className="text-sm text-green-600">+8% from last month</p>
            </div>
            <div className="bg-purple-500 p-3 rounded-lg">
              <Eye className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Customer Rating</p>
              <p className="text-2xl font-bold text-gray-900">4.8</p>
              <p className="text-sm text-green-600">+0.2 from last month</p>
            </div>
            <div className="bg-yellow-500 p-3 rounded-lg">
              <Star className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h3>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600">Chart visualization coming soon</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Products</h3>
          <div className="space-y-4">
            {recentProducts.slice(0, 3).map((product, index) => (
              <div key={product.id} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-lg font-bold text-gray-400">#{index + 1}</span>
                  <img src={product.image} alt={product.name} className="w-8 h-8 rounded object-cover" />
                  <span className="font-medium text-gray-900">{product.name}</span>
                </div>
                <span className="text-sm text-gray-600">{product.orders} orders</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
        <p className="text-gray-600">Manage your account preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settings Menu */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <nav className="space-y-2">
              {[
                { id: 'profile', label: 'Profile Information', icon: User },
                { id: 'security', label: 'Security', icon: Lock },
                { id: 'notifications', label: 'Notifications', icon: Bell },
                { id: 'billing', label: 'Billing', icon: CreditCard },
                { id: 'privacy', label: 'Privacy', icon: Shield },
                { id: 'preferences', label: 'Preferences', icon: Settings }
              ].map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors text-gray-700 hover:bg-gray-50"
                  >
                    <IconComponent className="h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Profile Information</h3>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                  <User className="h-10 w-10 text-green-600" />
                </div>
                <div>
                  <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
                    Change Photo
                  </button>
                  <p className="text-sm text-gray-600 mt-1">JPG, GIF or PNG. 1MB max.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    defaultValue={user?.name}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    defaultValue="user@example.com"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    defaultValue="+233 24 123 4567"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    defaultValue="Accra, Greater Accra"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                <textarea
                  rows={4}
                  defaultValue={user?.type === 'farmer' ? 'Experienced farmer specializing in organic vegetables and sustainable farming practices.' : 'Local buyer focused on sourcing fresh, quality produce for our restaurant chain.'}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                ></textarea>
              </div>

              <div className="flex justify-end space-x-4">
                <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'products':
        return renderProducts();
      case 'orders':
        return renderOrders();
      case 'purchases':
        return renderPurchases();
      case 'messages':
        return renderMessages();
      case 'favorites':
        return renderFavorites();
      case 'analytics':
        return renderAnalytics();
      case 'settings':
        return renderSettings();
      default:
        return renderOverview();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Dashboard Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
              <span className="text-gray-400">|</span>
              <span className="text-sm text-gray-600">Welcome back, {user?.name}</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">
                    {user?.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
              <nav className="space-y-2">
                {sidebarItems.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                        activeTab === item.id
                          ? 'bg-green-50 text-green-700 border border-green-200'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <IconComponent className="h-5 w-5" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;