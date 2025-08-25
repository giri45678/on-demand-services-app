import React from 'react';
import { User, LogOut, Home, Grid3X3, Calendar, MapPin, CreditCard } from 'lucide-react';
import { Page, User as UserType } from '../App';

interface NavigationProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  onLogout: () => void;
  user: UserType;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, onNavigate, onLogout, user }) => {
  const navItems = [
    { page: 'home' as Page, label: 'Home', icon: Home },
    { page: 'services' as Page, label: 'Services', icon: Grid3X3 },
    { page: 'booking' as Page, label: 'Booking', icon: Calendar },
    { page: 'location' as Page, label: 'Location', icon: MapPin },
    { page: 'payment' as Page, label: 'Payment', icon: CreditCard }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm border-b border-slate-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <h1 className="text-xl font-bold text-blue-600">ServicesApp</h1>
            
            <div className="hidden md:flex space-x-4">
              {navItems.map(({ page, label, icon: Icon }) => (
                <button
                  key={page}
                  onClick={() => onNavigate(page)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPage === page
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-slate-600 hover:text-blue-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon size={16} />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-slate-600">
              <User size={16} />
              <span className="hidden sm:inline text-sm">{user.name}</span>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 px-3 py-2 text-sm text-slate-600 hover:text-red-600 hover:bg-slate-100 rounded-md transition-colors"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation */}
      <div className="md:hidden border-t border-slate-200 bg-white">
        <div className="flex justify-around py-2">
          {navItems.slice(0, 4).map(({ page, label, icon: Icon }) => (
            <button
              key={page}
              onClick={() => onNavigate(page)}
              className={`flex flex-col items-center space-y-1 px-2 py-2 text-xs ${
                currentPage === page
                  ? 'text-blue-700'
                  : 'text-slate-600'
              }`}
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;