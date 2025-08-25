import React from 'react';
import { Page, BookingData } from '../App';
import { Sparkles, Wrench, Truck, GraduationCap, Clock, Star, ArrowRight } from 'lucide-react';

interface ServicesProps {
  onServiceSelect: (data: Partial<BookingData>) => void;
  onNavigate: (page: Page) => void;
}

const Services: React.FC<ServicesProps> = ({ onServiceSelect, onNavigate }) => {
  const services = [
    {
      id: 'cleaning',
      title: 'House Cleaning',
      description: 'Professional home cleaning service with eco-friendly products',
      price: 75,
      duration: '2-3 hours',
      rating: 4.8,
      reviews: 1284,
      icon: Sparkles,
      color: 'bg-blue-500',
    },
    {
      id: 'repair',
      title: 'Home Repair',
      description: 'Expert handyman services for all your home repair needs',
      price: 95,
      duration: '1-4 hours',
      rating: 4.9,
      reviews: 856,
      icon: Wrench,
      color: 'bg-green-500',
    },
    {
      id: 'delivery',
      title: 'Delivery Service',
      description: 'Fast and reliable delivery for packages and groceries',
      price: 25,
      duration: '30-60 mins',
      rating: 4.7,
      reviews: 2341,
      icon: Truck,
      color: 'bg-purple-500',
    },
    {
      id: 'tutoring',
      title: 'Personal Tutoring',
      description: 'One-on-one tutoring sessions with certified professionals',
      price: 65,
      duration: '1 hour',
      rating: 4.9,
      reviews: 432,
      icon: GraduationCap,
      color: 'bg-orange-500',
    },
  ];

  const handleBookService = (service: typeof services[0]) => {
    onServiceSelect({
      service: service.title,
      price: service.price,
    });
    onNavigate('booking');
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            On-Demand Services
          </h1>
          <p className="text-lg text-gray-600">
            Choose from our wide range of professional services, available when you need them.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-lg transition-all duration-200 overflow-hidden group"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`${service.color} w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-800">${service.price}</div>
                      <div className="text-sm text-gray-500">Starting from</div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {service.description}
                  </p>

                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="w-4 h-4 mr-1" />
                      {service.duration}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Star className="w-4 h-4 mr-1 text-yellow-500 fill-current" />
                      {service.rating} ({service.reviews} reviews)
                    </div>
                  </div>

                  <button
                    onClick={() => handleBookService(service)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors inline-flex items-center justify-center group"
                  >
                    Book Now
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Features Section */}
        <div className="mt-12 bg-white rounded-xl p-8 shadow-sm border border-slate-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Why Choose Our Services?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Verified Professionals</h3>
              <p className="text-gray-600">All service providers are background-checked and certified</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">On-Time Service</h3>
              <p className="text-gray-600">Guaranteed punctual service delivery every time</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Satisfaction Guaranteed</h3>
              <p className="text-gray-600">100% money-back guarantee if you're not satisfied</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;