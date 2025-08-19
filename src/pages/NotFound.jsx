import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  const popularPages = [
    { name: 'Menu', path: '/menu', icon: '📋' },
    { name: 'Order Online', path: '/order', icon: '🛒' },
    { name: 'Reservations', path: '/reservations', icon: '📅' },
    { name: 'About Us', path: '/about', icon: '☕' },
    { name: 'Contact', path: '/contact', icon: '📞' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg w-full text-center">
        {/* Coffee Cup Illustration */}
        <div className="mb-8">
          <div className="relative mx-auto w-32 h-32 bg-primary-100 rounded-full flex items-center justify-center">
            <div className="text-6xl">☕</div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent-500 rounded-full flex items-center justify-center">
              <span className="text-primary-800 text-xl">?</span>
            </div>
          </div>
        </div>

        {/* Error Message */}
        <div className="mb-8">
          <h1 className="text-6xl font-bold text-primary-800 mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-primary-700 mb-4">
            Oops! This page seems to have gone for a coffee break
          </h2>
          <p className="text-gray-600 mb-8">
            The page you're looking for doesn't exist or has been moved. 
            Don't worry though - our coffee is still brewing and ready for you!
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mb-12">
          <Link
            to="/"
            className="btn-primary text-lg px-8 py-4 inline-block mb-4 mr-4"
          >
            Go Home
          </Link>
          <Link
            to="/menu"
            className="btn-secondary text-lg px-8 py-4 inline-block mb-4"
          >
            View Menu
          </Link>
        </div>

        {/* Popular Pages */}
        <div className="card p-8">
          <h3 className="text-lg font-semibold text-primary-800 mb-6">
            Popular Pages
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {popularPages.map((page) => (
              <Link
                key={page.path}
                to={page.path}
                className="flex items-center p-3 rounded-lg hover:bg-primary-50 transition-colors group"
              >
                <span className="text-2xl mr-3">{page.icon}</span>
                <span className="text-gray-700 group-hover:text-primary-600 font-medium">
                  {page.name}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Help Section */}
        <div className="mt-8 text-sm text-gray-500">
          <p>
            Still can't find what you're looking for?{' '}
            <Link to="/contact" className="text-primary-600 hover:text-primary-700 underline">
              Contact us
            </Link>{' '}
            and we'll help you out!
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;