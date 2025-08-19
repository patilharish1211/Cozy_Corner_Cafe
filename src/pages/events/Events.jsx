import React, { useState } from 'react';
import { eventsData } from '../../data/eventsData';

const Events = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Events' },
    { id: 'workshop', name: 'Workshops' },
    { id: 'music', name: 'Music' },
    { id: 'social', name: 'Social' },
    { id: 'special', name: 'Special Events' },
    { id: 'family', name: 'Family' }
  ];

  const filteredEvents = selectedCategory === 'all' 
    ? eventsData.upcomingEvents 
    : eventsData.upcomingEvents.filter(event => event.category === selectedCategory);

  const featuredEvents = eventsData.upcomingEvents.filter(event => event.featured);

  const handleRSVP = (eventId) => {
    alert('RSVP functionality would be implemented here. Thank you for your interest!');
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getAvailabilityStatus = (capacity, registered) => {
    const percentage = (registered / capacity) * 100;
    if (percentage >= 100) return { status: 'full', color: 'text-red-600', text: 'Sold Out' };
    if (percentage >= 80) return { status: 'limited', color: 'text-orange-600', text: 'Limited Spots' };
    return { status: 'available', color: 'text-green-600', text: 'Available' };
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-primary-800 text-white py-20">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Events & Offers</h1>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join us for special events, workshops, and exclusive offers. 
              Connect with fellow coffee lovers and create memorable experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-800 mb-4">Featured Events</h2>
            <p className="text-lg text-gray-600">Don't miss these special upcoming events</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredEvents.map((event) => {
              const availability = getAvailabilityStatus(event.capacity, event.registered);
              return (
                <div key={event.id} className="card overflow-hidden group">
                  <div className="relative">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-accent-500 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
                        Featured
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium bg-white ${availability.color}`}>
                        {availability.text}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-primary-800 mb-2">{event.title}</h3>
                    <div className="flex items-center text-gray-600 mb-2">
                      <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm">{formatDate(event.date)}</span>
                    </div>
                    <div className="flex items-center text-gray-600 mb-3">
                      <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm">{event.time}</span>
                    </div>
                    <p className="text-gray-600 mb-4 text-sm">{event.description}</p>
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-lg font-bold text-primary-600">{event.price}</span>
                        <p className="text-xs text-gray-500">{event.registered}/{event.capacity} registered</p>
                      </div>
                      <button
                        onClick={() => handleRSVP(event.id)}
                        disabled={availability.status === 'full'}
                        className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-200 ${
                          availability.status === 'full'
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'btn-primary'
                        }`}
                      >
                        {availability.status === 'full' ? 'Sold Out' : 'RSVP'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* All Events */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-800 mb-4">All Events</h2>
            <p className="text-lg text-gray-600">Browse all our upcoming events by category</p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Events Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => {
              const availability = getAvailabilityStatus(event.capacity, event.registered);
              return (
                <div key={event.id} className="card overflow-hidden">
                  <div className="relative">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-40 object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium bg-white ${availability.color}`}>
                        {availability.text}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-primary-800 mb-2">{event.title}</h3>
                    <div className="text-sm text-gray-600 mb-2">
                      {formatDate(event.date)} • {event.time}
                    </div>
                    <p className="text-gray-600 mb-4 text-sm">{event.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-primary-600">{event.price}</span>
                      <button
                        onClick={() => handleRSVP(event.id)}
                        disabled={availability.status === 'full'}
                        className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-200 ${
                          availability.status === 'full'
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'btn-primary'
                        }`}
                      >
                        {availability.status === 'full' ? 'Sold Out' : 'RSVP'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-800 mb-4">Special Offers</h2>
            <p className="text-lg text-gray-600">Take advantage of our current promotions and deals</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {eventsData.offers.map((offer) => (
              <div key={offer.id} className={`card p-8 ${offer.featured ? 'ring-2 ring-primary-600' : ''}`}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-primary-800 mb-2">{offer.title}</h3>
                    {offer.featured && (
                      <span className="bg-accent-500 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
                        Featured
                      </span>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="text-2xl mb-2">
                      {offer.type === 'discount' && '💰'}
                      {offer.type === 'loyalty' && '⭐'}
                      {offer.type === 'combo' && '🍽️'}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{offer.description}</p>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-500">Valid until: {offer.validUntil}</p>
                    {offer.code && (
                      <p className="text-sm font-medium text-primary-600">Code: {offer.code}</p>
                    )}
                  </div>
                  <button className="btn-outline text-sm px-4 py-2">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="section-padding bg-primary-50">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-800 mb-4">Past Events</h2>
            <p className="text-lg text-gray-600">Take a look at some of our recent successful events</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {eventsData.pastEvents.map((event) => (
              <div key={event.id} className="card overflow-hidden">
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-48 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-2/3 p-6">
                    <h3 className="text-lg font-semibold text-primary-800 mb-2">{event.title}</h3>
                    <div className="text-sm text-gray-600 mb-3">
                      {formatDate(event.date)} • {event.time}
                    </div>
                    <p className="text-gray-600 mb-4 text-sm">{event.description}</p>
                    <div className="flex items-center text-sm text-gray-500">
                      <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                      </svg>
                      {event.attendees} attendees
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="section-padding bg-primary-800 text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter to be the first to know about upcoming events, 
            special offers, and exclusive promotions.
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-l-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-accent-500"
              />
              <button className="bg-accent-500 text-primary-800 px-6 py-3 rounded-r-lg font-medium hover:bg-accent-600 transition-colors duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;