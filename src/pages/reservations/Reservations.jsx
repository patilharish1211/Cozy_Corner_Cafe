import React, { useState } from 'react';

const Reservations = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    specialRequests: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const timeSlots = [
    '8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
    '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      alert('Reservation request submitted successfully! We will confirm your booking via email within 24 hours.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
        specialRequests: ''
      });
      setIsSubmitting(false);
    }, 1000);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-primary-800 text-white py-20">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Make a Reservation</h1>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Reserve your table and guarantee your spot in our cozy cafe. Perfect for special occasions, 
              business meetings, or simply ensuring you have a place to relax.
            </p>
          </div>
        </div>
      </section>

      <div className="container-max px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Reservation Form */}
          <div className="card p-8">
            <h2 className="text-2xl font-bold text-primary-800 mb-6">Reservation Details</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                    Date *
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    required
                    min={today}
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-2">
                    Time *
                  </label>
                  <select
                    id="time"
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="">Select time</option>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label htmlFor="guests" className="block text-sm font-medium text-gray-700 mb-2">
                    Guests *
                  </label>
                  <select
                    id="guests"
                    name="guests"
                    required
                    value={formData.guests}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                      <option key={num} value={num.toString()}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="specialRequests" className="block text-sm font-medium text-gray-700 mb-2">
                  Special Requests
                </label>
                <textarea
                  id="specialRequests"
                  name="specialRequests"
                  rows={4}
                  value={formData.specialRequests}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Any special requests, dietary restrictions, or occasion details..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 px-6 rounded-lg font-medium text-lg transition-all duration-200 ${
                  isSubmitting
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'btn-primary hover:transform hover:scale-105'
                }`}
              >
                {isSubmitting ? 'Submitting...' : 'Request Reservation'}
              </button>
            </form>

            <div className="mt-6 p-4 bg-accent-50 rounded-lg">
              <p className="text-sm text-primary-700">
                <strong>Note:</strong> This is a reservation request. We will confirm your booking via email 
                within 24 hours. For immediate assistance, please call us at (555) 123-4567.
              </p>
            </div>
          </div>

          {/* Information Section */}
          <div className="space-y-8">
            {/* Hours & Contact */}
            <div className="card p-8">
              <h3 className="text-xl font-bold text-primary-800 mb-4">Hours & Contact</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <p className="font-medium text-primary-800">Opening Hours</p>
                    <p className="text-gray-600">Mon-Fri: 7:00 AM - 9:00 PM</p>
                    <p className="text-gray-600">Sat: 8:00 AM - 10:00 PM</p>
                    <p className="text-gray-600">Sun: 8:00 AM - 8:00 PM</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  <div>
                    <p className="font-medium text-primary-800">Phone</p>
                    <p className="text-gray-600">(555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <p className="font-medium text-primary-800">Location</p>
                    <p className="text-gray-600">123 Coffee Street</p>
                    <p className="text-gray-600">Downtown, City 12345</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Reservation Policy */}
            <div className="card p-8">
              <h3 className="text-xl font-bold text-primary-800 mb-4">Reservation Policy</h3>
              <div className="space-y-3 text-gray-600">
                <div className="flex items-start space-x-2">
                  <span className="text-primary-600 mt-1">•</span>
                  <p>Reservations are recommended, especially during peak hours and weekends.</p>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-primary-600 mt-1">•</span>
                  <p>We hold reservations for 15 minutes past the reserved time.</p>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-primary-600 mt-1">•</span>
                  <p>For parties of 6 or more, please call us directly to ensure availability.</p>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-primary-600 mt-1">•</span>
                  <p>Cancellations can be made up to 2 hours before your reservation time.</p>
                </div>
                <div className="flex items-start space-x-2">
                  <span className="text-primary-600 mt-1">•</span>
                  <p>We welcome walk-ins based on availability.</p>
                </div>
              </div>
            </div>

            {/* Special Events */}
            <div className="card p-8">
              <h3 className="text-xl font-bold text-primary-800 mb-4">Special Events</h3>
              <p className="text-gray-600 mb-4">
                Planning a special celebration? We offer private dining options and can accommodate 
                special requests for birthdays, anniversaries, business meetings, and more.
              </p>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="text-primary-600">🎂</span>
                  <span className="text-gray-700">Birthday celebrations</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-primary-600">💼</span>
                  <span className="text-gray-700">Business meetings</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-primary-600">👥</span>
                  <span className="text-gray-700">Group gatherings</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-primary-600">💕</span>
                  <span className="text-gray-700">Date nights</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reservations;