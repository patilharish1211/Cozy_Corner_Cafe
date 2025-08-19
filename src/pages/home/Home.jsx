import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const features = [
    {
      icon: '☕',
      title: 'Premium Coffee',
      description: 'Freshly roasted beans from around the world, expertly brewed to perfection.'
    },
    {
      icon: '🍰',
      title: 'Fresh Pastries',
      description: 'Homemade pastries and desserts baked daily with the finest ingredients.'
    },
    {
      icon: '🏠',
      title: 'Cozy Atmosphere',
      description: 'A warm, welcoming space perfect for work, meetings, or relaxation.'
    },
    {
      icon: '📱',
      title: 'Online Ordering',
      description: 'Order ahead for pickup or delivery through our convenient online system.'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      text: 'The best coffee in town! The atmosphere is perfect for getting work done.',
      rating: 5
    },
    {
      name: 'Mike Chen',
      text: 'Amazing pastries and friendly staff. This place has become my daily routine.',
      rating: 5
    },
    {
      name: 'Emily Davis',
      text: 'Love the cozy vibe and the quality of food. Highly recommend!',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
          }}
        ></div>
        
        <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Welcome to
            <span className="block text-accent-500">Cozy Corner Cafe</span>
          </h1>
          <p className="text-xl sm:text-2xl mb-8 max-w-3xl mx-auto">
            Where every cup tells a story and every bite creates a memory. 
            Experience the perfect blend of exceptional coffee, delicious food, and warm hospitality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/menu" className="btn-primary text-lg px-8 py-4">
              View Our Menu
            </Link>
            <Link to="/order" className="btn-secondary text-lg px-8 py-4">
              Order Online
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-800 mb-4">
              Why Choose Cozy Corner?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're more than just a cafe - we're your neighborhood gathering place where quality meets comfort.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card p-8 text-center hover:transform hover:scale-105 transition-all duration-300">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-primary-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Items Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-800 mb-4">
              Our Signature Items
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our most loved creations, crafted with passion and served with pride.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card overflow-hidden group">
              <div className="h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Cozy Corner Blend Coffee"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-primary-800 mb-2">Cozy Corner Blend</h3>
                <p className="text-gray-600 mb-4">Our signature coffee blend with notes of chocolate and caramel.</p>
                <span className="text-2xl font-bold text-primary-600">$4.50</span>
              </div>
            </div>
            
            <div className="card overflow-hidden group">
              <div className="h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
                  alt="Fresh Artisan Croissant"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-primary-800 mb-2">Artisan Croissant</h3>
                <p className="text-gray-600 mb-4">Buttery, flaky croissant baked fresh every morning.</p>
                <span className="text-2xl font-bold text-primary-600">$3.25</span>
              </div>
            </div>
            
            <div className="card overflow-hidden group">
              <div className="h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Seasonal Latte with Latte Art"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-primary-800 mb-2">Seasonal Latte</h3>
                <p className="text-gray-600 mb-4">Rotating seasonal flavors made with premium ingredients.</p>
                <span className="text-2xl font-bold text-primary-600">$5.75</span>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link to="/menu" className="btn-primary">
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-primary-50">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-800 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it - hear from our amazing community of coffee lovers.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card p-8">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-primary-800">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-800 text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Experience Cozy Corner?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join us today for an unforgettable coffee experience. Whether you're dining in or ordering online, 
            we're here to make your day a little brighter.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/reservations" className="btn-secondary text-lg px-8 py-4">
              Make a Reservation
            </Link>
            <Link to="/contact" className="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary-800">
              Visit Us Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;