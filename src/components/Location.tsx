import React, { useState } from 'react';
import { Page, BookingData } from '../App';
import { MapPin, ArrowRight, Home, Building } from 'lucide-react';

interface LocationProps {
  bookingData: BookingData;
  onUpdateLocation: (data: Partial<BookingData>) => void;
  onNavigate: (page: Page) => void;
}

const Location: React.FC<LocationProps> = ({ bookingData, onUpdateLocation, onNavigate }) => {
  const [address, setAddress] = useState(bookingData.location || '');
  const [addressType, setAddressType] = useState<'home' | 'office'>('home');

  const handleContinue = () => {
    if (address.trim()) {
      onUpdateLocation({ location: address });
      onNavigate('payment');
    }
  };

  const savedAddresses = [
    {
      type: 'home',
      label: 'Home',
      address: '123 Main Street, Apt 4B, New York, NY 10001',
      icon: Home
    },
    {
      type: 'office',
      label: 'Office',
      address: '456 Business Ave, Suite 200, New York, NY 10002',
      icon: Building
    }
  ];

  const handleSelectSavedAddress = (savedAddress: string) => {
    setAddress(savedAddress);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Service Location
          </h1>
          <p className="text-lg text-gray-600">
            Where should we provide the service?
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                ✓
              </div>
              <span className="ml-2 text-sm text-green-600">Booking</span>
            </div>
            <div className="w-8 h-px bg-blue-600"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                2
              </div>
              <span className="ml-2 text-sm font-medium text-blue-600">Location</span>
            </div>
            <div className="w-8 h-px bg-gray-300"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gray-300 text-gray-500 rounded-full flex items-center justify-center text-sm font-semibold">
                3
              </div>
              <span className="ml-2 text-sm text-gray-500">Payment</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Location Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              {/* Saved Addresses */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Saved Addresses</h3>
                <div className="space-y-3">
                  {savedAddresses.map((savedAddr) => {
                    const Icon = savedAddr.icon;
                    return (
                      <button
                        key={savedAddr.type}
                        onClick={() => handleSelectSavedAddress(savedAddr.address)}
                        className={`w-full p-4 border rounded-lg text-left transition-all hover:border-blue-300 hover:bg-blue-50 ${
                          address === savedAddr.address
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-200'
                        }`}
                      >
                        <div className="flex items-start">
                          <Icon className="w-5 h-5 text-gray-600 mt-0.5 mr-3" />
                          <div>
                            <div className="font-medium text-gray-800">{savedAddr.label}</div>
                            <div className="text-sm text-gray-600 mt-1">{savedAddr.address}</div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* New Address */}
              <div>
                <div className="flex items-center mb-4">
                  <MapPin className="w-5 h-5 text-gray-600 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-800">Enter New Address</h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Address
                    </label>
                    <textarea
                      id="address"
                      rows={3}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                      placeholder="Enter your complete address including street, city, state, and zip code..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address Type
                    </label>
                    <div className="flex space-x-4">
                      <button
                        type="button"
                        onClick={() => setAddressType('home')}
                        className={`flex items-center px-4 py-2 rounded-lg border transition-all ${
                          addressType === 'home'
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white border-gray-200 text-gray-700 hover:border-blue-300'
                        }`}
                      >
                        <Home className="w-4 h-4 mr-2" />
                        Home
                      </button>
                      <button
                        type="button"
                        onClick={() => setAddressType('office')}
                        className={`flex items-center px-4 py-2 rounded-lg border transition-all ${
                          addressType === 'office'
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white border-gray-200 text-gray-700 hover:border-blue-300'
                        }`}
                      >
                        <Building className="w-4 h-4 mr-2" />
                        Office
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Booking Summary</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Service:</span>
                  <span className="font-medium">{bookingData.service}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">
                    {bookingData.date ? new Date(bookingData.date + 'T00:00:00').toLocaleDateString() : ''}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-medium">
                    {bookingData.time ? (() => {
                      const [hour, minute] = bookingData.time.split(':');
                      const hourNum = parseInt(hour);
                      const ampm = hourNum >= 12 ? 'PM' : 'AM';
                      const displayHour = hourNum % 12 || 12;
                      return `${displayHour}:${minute} ${ampm}`;
                    })() : ''}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium text-sm">
                    {address ? (address.length > 20 ? address.substring(0, 20) + '...' : address) : 'Not selected'}
                  </span>
                </div>
                <hr className="border-gray-200" />
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total:</span>
                  <span className="text-blue-600">${bookingData.price}</span>
                </div>
              </div>

              <button
                onClick={handleContinue}
                disabled={!address.trim()}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-colors inline-flex items-center justify-center"
              >
                Continue to Payment
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Location;