import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  const teamMembers = [
    {
      name: 'Sarah Martinez',
      role: 'Founder & Head Barista',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      bio: 'With 15 years of coffee expertise, Sarah founded Cozy Corner to create a community space where exceptional coffee meets warm hospitality.'
    },
    {
      name: 'Marcus Chen',
      role: 'Head Chef',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      bio: 'Marcus brings culinary excellence to our kitchen, crafting fresh pastries and meals that perfectly complement our coffee offerings.'
    },
    {
      name: 'Emma Thompson',
      role: 'Operations Manager',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      bio: 'Emma ensures every customer experience is exceptional, managing our daily operations with attention to detail and genuine care.'
    },
    {
      name: 'David Rodriguez',
      role: 'Coffee Roaster',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      bio: 'David is our master roaster, carefully selecting and roasting beans to bring out the unique flavors that make our coffee special.'
    }
  ];

  const values = [
    {
      icon: '☕',
      title: 'Quality First',
      description: 'We source the finest beans and ingredients, ensuring every cup and bite meets our high standards.'
    },
    {
      icon: '🤝',
      title: 'Community Focus',
      description: 'We believe in building connections and creating a welcoming space for everyone in our neighborhood.'
    },
    {
      icon: '🌱',
      title: 'Sustainability',
      description: 'We are committed to ethical sourcing and environmentally responsible practices in everything we do.'
    },
    {
      icon: '❤️',
      title: 'Passion & Care',
      description: 'Every drink is crafted with love, and every customer is treated like family.'
    }
  ];

  const milestones = [
    {
      year: '2018',
      title: 'The Beginning',
      description: 'Sarah opened the first Cozy Corner Cafe with a vision to create the perfect neighborhood gathering place.'
    },
    {
      year: '2019',
      title: 'Community Growth',
      description: 'Became the go-to spot for local professionals, students, and families. Introduced our signature blend.'
    },
    {
      year: '2020',
      title: 'Adapting Together',
      description: 'Launched online ordering and delivery services, keeping our community connected during challenging times.'
    },
    {
      year: '2021',
      title: 'Recognition',
      description: 'Won "Best Local Cafe" award and expanded our menu with locally-sourced ingredients.'
    },
    {
      year: '2022',
      title: 'Sustainability Initiative',
      description: 'Implemented comprehensive recycling program and partnered with local farms for fresh ingredients.'
    },
    {
      year: '2023',
      title: 'Digital Innovation',
      description: 'Launched our new website and mobile-friendly ordering system to better serve our growing community.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-primary-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-primary-900"></div>
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`
          }}
        ></div>
        
        <div className="relative container-max px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">Our Story</h1>
            <p className="text-xl max-w-3xl mx-auto">
              More than just a cafe, we're a community hub where stories are shared, 
              friendships are formed, and every cup tells a tale of passion and dedication.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-primary-800 mb-6">The Cozy Corner Story</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  It all started with a simple dream: to create a place where exceptional coffee meets genuine hospitality. 
                  In 2018, Sarah Martinez opened the doors to Cozy Corner Cafe, transforming a small corner space into 
                  what would become the heart of our community.
                </p>
                <p>
                  What began as a passion project has grown into something much more meaningful. We've become a gathering 
                  place for remote workers seeking the perfect blend of productivity and comfort, families creating weekend 
                  traditions, and friends catching up over expertly crafted lattes.
                </p>
                <p>
                  Every day, we're reminded that we're not just serving coffee – we're fostering connections, supporting 
                  dreams, and creating moments that matter. From the early morning regulars who know their order by heart 
                  to the first-time visitors who become lifelong friends, each person who walks through our doors adds 
                  to our story.
                </p>
                <p>
                  Today, Cozy Corner Cafe stands as a testament to the power of community, quality, and the simple joy 
                  that comes from sharing a perfect cup of coffee with the people who matter most.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-w-4 aspect-h-3 rounded-xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Cozy Corner Cafe Interior"
                  className="w-full h-96 object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent-500 rounded-full flex items-center justify-center shadow-xl">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-800">5+</div>
                  <div className="text-sm text-primary-700">Years</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-primary-800 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These core principles guide everything we do, from sourcing our beans to serving our community.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card p-8 text-center hover:transform hover:scale-105 transition-all duration-300">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-primary-800 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-primary-800 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The passionate people behind every perfect cup and memorable experience.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="card overflow-hidden group">
                <div className="relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-primary-800 mb-1">{member.name}</h3>
                  <p className="text-primary-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section-padding bg-primary-50">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-primary-800 mb-4">Our Journey</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From humble beginnings to community cornerstone - here's how we've grown together.
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary-300 hidden lg:block"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex flex-col lg:flex-row items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className="flex-1 lg:pr-8">
                    <div className={`card p-6 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                      <div className="inline-block bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium mb-3">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-semibold text-primary-800 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="hidden lg:block w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                  
                  <div className="flex-1 lg:pl-8"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-primary-800 mb-4">Awards & Recognition</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're honored to be recognized by our community and industry peers.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🏆</span>
              </div>
              <h3 className="text-lg font-semibold text-primary-800 mb-2">Best Local Cafe 2021</h3>
              <p className="text-gray-600">City's Choice Awards</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🌟</span>
              </div>
              <h3 className="text-lg font-semibold text-primary-800 mb-2">Excellence in Service</h3>
              <p className="text-gray-600">Local Business Association</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🌱</span>
              </div>
              <h3 className="text-lg font-semibold text-primary-800 mb-2">Sustainability Leader</h3>
              <p className="text-gray-600">Green Business Certification</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-800 text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold mb-4">Become Part of Our Story</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Every customer adds a new chapter to our story. Come experience the warmth, 
            quality, and community that makes Cozy Corner special.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/menu" className="btn-secondary text-lg px-8 py-4">
              View Our Menu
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

export default About;