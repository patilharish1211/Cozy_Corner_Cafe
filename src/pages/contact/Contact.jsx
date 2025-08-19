import React from 'react';
import Form from '../../components/ui/Form';

const Contact = () => {
  const contactFormFields = [
    {
      name: 'name',
      label: 'Full Name',
      type: 'text',
      required: true,
      placeholder: 'Enter your full name'
    },
    {
      name: 'email',
      label: 'Email Address',
      type: 'email',
      required: true,
      placeholder: 'Enter your email address'
    },
    {
      name: 'phone',
      label: 'Phone Number',
      type: 'tel',
      required: false,
      placeholder: 'Enter your phone number'
    },
    {
      name: 'subject',
      label: 'Subject',
      type: 'select',
      required: true,
      placeholder: 'Select a subject',
      options: [
        { value: 'general', label: 'General Inquiry' },
        { value: 'reservation', label: 'Reservation Question' },
        { value: 'catering', label: 'Catering Services' },
        { value: 'events', label: 'Private Events' },
        { value: 'feedback', label: 'Feedback' },
        { value: 'other', label: 'Other' }
      ]
    },
    {
      name: 'message',
      label: 'Message',
      type: 'textarea',
      required: true,
      rows: 6,
      placeholder: 'Tell us how we can help you...'
    }
  ];

  const handleContactSubmit = async (formData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    alert('Thank you for your message! We will get back to you within 24 hours.');
  };

  const contactInfo = [
    {
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
        </svg>
      ),
      title: 'Visit Us',
      details: ['123 Coffee Street', 'Downtown, City 12345'],
      action: 'Get Directions'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
        </svg>
      ),
      title: 'Call Us',
      details: ['(555) 123-4567', 'Available 7 days a week'],
      action: 'Call Now'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
        </svg>
      ),
      title: 'Email Us',
      details: ['hello@cozycorner.cafe', 'We respond within 24 hours'],
      action: 'Send Email'
    }
  ];

  const hours = [
    { day: 'Monday - Friday', hours: '7:00 AM - 9:00 PM' },
    { day: 'Saturday', hours: '8:00 AM - 10:00 PM' },
    { day: 'Sunday', hours: '8:00 AM - 8:00 PM' }
  ];

  const socialLinks = [
    {
      name: 'Facebook',
      url: 'https://facebook.com',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      )
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.297-3.323C5.902 8.198 7.053 7.708 8.35 7.708s2.448.49 3.323 1.297c.876.876 1.366 2.027 1.366 3.324s-.49 2.448-1.297 3.323c-.876.876-2.027 1.366-3.324 1.366zm7.718 0c-1.297 0-2.448-.49-3.323-1.297-.876-.876-1.366-2.027-1.366-3.324s.49-2.448 1.297-3.323c.876-.876 2.027-1.366 3.324-1.366s2.448.49 3.323 1.297c.876.876 1.366 2.027 1.366 3.324s-.49 2.448-1.297 3.323c-.876.876-2.027 1.366-3.324 1.366z"/>
        </svg>
      )
    },
    {
      name: 'Twitter',
      url: 'https://twitter.com',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        </svg>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-primary-800 text-white py-20">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              We'd love to hear from you! Whether you have questions, feedback, or just want to say hello, 
              we're here to help and connect with our community.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <div key={index} className="card p-8 text-center hover:shadow-xl transition-shadow duration-300">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="text-primary-600">
                    {info.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-primary-800 mb-3">{info.title}</h3>
                <div className="space-y-1 mb-4">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600">{detail}</p>
                  ))}
                </div>
                <button className="text-primary-600 hover:text-primary-700 font-medium">
                  {info.action} →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map and Contact Form */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Map */}
            <div>
              <h2 className="text-2xl font-bold text-primary-800 mb-6">Find Us</h2>
              <div className="card overflow-hidden">
                {/* Placeholder for Google Maps */}
                <div className="w-full h-96 bg-gradient-to-br from-primary-200 to-primary-400 flex items-center justify-center">
                  <div className="text-center text-primary-800">
                    <svg className="w-16 h-16 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    <p className="text-lg font-medium">Interactive Map</p>
                    <p className="text-sm">Google Maps integration would be here</p>
                  </div>
                </div>
              </div>
              
              {/* Hours */}
              <div className="card p-6 mt-6">
                <h3 className="text-lg font-semibold text-primary-800 mb-4">Opening Hours</h3>
                <div className="space-y-3">
                  {hours.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-gray-700">{schedule.day}</span>
                      <span className="font-medium text-primary-800">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-primary-800 mb-6">Send us a Message</h2>
              <div className="card p-8">
                <Form
                  fields={contactFormFields}
                  onSubmit={handleContactSubmit}
                  submitText="Send Message"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-800 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600">Quick answers to common questions</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-primary-800 mb-2">Do you offer catering services?</h3>
                <p className="text-gray-600">Yes! We provide catering for events of all sizes. Contact us for a custom quote and menu options.</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-primary-800 mb-2">Can I host private events at your cafe?</h3>
                <p className="text-gray-600">Absolutely! We have space available for private events. Please contact us to discuss your needs and availability.</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-primary-800 mb-2">Do you have WiFi?</h3>
                <p className="text-gray-600">Yes, we offer free high-speed WiFi for all customers. Perfect for remote work or studying.</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-primary-800 mb-2">Are you hiring?</h3>
                <p className="text-gray-600">We're always looking for passionate team members! Send your resume to careers@cozycorner.cafe.</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-primary-800 mb-2">Do you have parking?</h3>
                <p className="text-gray-600">Yes, we have a small parking lot behind the building, plus street parking is available.</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-primary-800 mb-2">Can I buy gift cards?</h3>
                <p className="text-gray-600">Yes! Gift cards are available in-store and make perfect gifts for coffee lovers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="section-padding bg-primary-50">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold text-primary-800 mb-4">Follow Us</h2>
          <p className="text-lg text-gray-600 mb-8">
            Stay connected and see what's happening at Cozy Corner
          </p>
          
          <div className="flex justify-center space-x-6">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary-600 hover:text-white hover:bg-primary-600 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-800 text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold mb-4">We Can't Wait to Meet You</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Whether you're stopping by for your morning coffee or planning a special event, 
            we're here to make your experience exceptional.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-secondary text-lg px-8 py-4">
              Visit Us Today
            </button>
            <button className="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary-800">
              View Menu
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;