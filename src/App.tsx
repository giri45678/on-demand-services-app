import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Auth from './components/Auth';
import Home from './components/Home';
import Services from './components/Services';
import Booking from './components/Booking';
import Location from './components/Location';
import Payment from './components/Payment';

export type Page = 'auth' | 'home' | 'services' | 'booking' | 'location' | 'payment';

export interface User {
  email: string;
  name: string;
}

export interface BookingData {
  service: string;
  date: string;
  time: string;
  location: string;
  price: number;
}

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('auth');
  const [user, setUser] = useState<User | null>(null);
  const [bookingData, setBookingData] = useState<BookingData>({
    service: '',
    date: '',
    time: '',
    location: '',
    price: 0
  });

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('auth');
    setBookingData({
      service: '',
      date: '',
      time: '',
      location: '',
      price: 0
    });
  };

  const updateBooking = (data: Partial<BookingData>) => {
    setBookingData(prev => ({ ...prev, ...data }));
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'auth':
        return <Auth onLogin={handleLogin} />;
      case 'home':
        return <Home user={user} onNavigate={navigateTo} />;
      case 'services':
        return <Services onServiceSelect={updateBooking} onNavigate={navigateTo} />;
      case 'booking':
        return <Booking bookingData={bookingData} onUpdateBooking={updateBooking} onNavigate={navigateTo} />;
      case 'location':
        return <Location bookingData={bookingData} onUpdateLocation={updateBooking} onNavigate={navigateTo} />;
      case 'payment':
        return <Payment bookingData={bookingData} onNavigate={navigateTo} onLogout={handleLogout} />;
      default:
        return <Auth onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {user && currentPage !== 'auth' && (
        <Navigation 
          currentPage={currentPage} 
          onNavigate={navigateTo} 
          onLogout={handleLogout}
          user={user}
        />
      )}
      <main className={user && currentPage !== 'auth' ? 'pt-16' : ''}>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;