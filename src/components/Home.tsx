import React from 'react';
import { User as UserType, Page } from '../App';
import { Sparkles, Grid3X3, Calendar, MapPin, CreditCard, ArrowRight } from 'lucide-react';

interface HomeProps {
  user: UserType | null;
  onNavigate: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ user, onNavigate }) => {
  const quickActions = [
    {
      title: 'Browse Services',
      description: 'Explore our wide range of on-demand services',
      icon: Grid3X3,
      page: 'services' as Page,
      color: 'bg-blue-500',
    },
    {
      title: 'My Bookings',
      description: 'View and manage your service bookings',
      icon: Calendar,
      page: 'booking' as Page,
      color: 'bg-green-500',
    },
    {
      title: 'Location Settings',
      description: 'Update your service location preferences',
      icon: MapPin,
      page: 'location' as Page,
      color: 'bg-purple-500',
    },
    {
      title: 'Payment Methods',
      description: 'Manage your payment options',
      icon: CreditCard,
      page: 'payment' as Page,
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 md:p-12 mb-8 text-white">
          <div className="flex items-center mb-4">
            <Sparkles className="w-8 h-8 mr-3" />
            <h1 className="text-3xl md:text-4xl font-bold">
              Welcome back, {user?.name}!
            </h1>
          </div>
          <p className="text-xl text-blue-100 mb-6">
            Ready to book your next on-demand service? Let's get started.
          </p>
          <button
            onClick={() => onNavigate('services')}
            className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors inline-flex items-center"
          >
            Browse Services
            <ArrowRight className="w-5 h-5 ml-2" />
          </button>
        </div>

        {/* Quick Actions Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map(({ title, description, icon: Icon, page, color }) => (
              <button
                key={title}
                onClick={() => onNavigate(page)}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 text-left group border border-slate-200 hover:border-blue-200"
              >
                <div className={`${color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{title}</h3>
                <p className="text-sm text-gray-600">{description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-slate-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Activity</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">12</div>
              <p className="text-gray-600">Services Booked</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">8</div>
              <p className="text-gray-600">Completed</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">4.8</div>
              <p className="text-gray-600">Average Rating</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;