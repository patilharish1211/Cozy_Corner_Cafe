import React, { useState } from 'react';

const FAQ = () => {
  const [openItems, setOpenItems] = useState(new Set());

  const toggleItem = (index) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  const faqCategories = [
    {
      title: 'General Information',
      questions: [
        {
          question: 'What are your opening hours?',
          answer: 'We are open Monday-Friday from 7:00 AM to 9:00 PM, Saturday from 8:00 AM to 10:00 PM, and Sunday from 8:00 AM to 8:00 PM. Holiday hours may vary, so please check our website or call ahead.'
        },
        {
          question: 'Where are you located?',
          answer: 'We are located at 123 Coffee Street in Downtown, City 12345. We have a small parking lot behind the building, and street parking is also available.'
        },
        {
          question: 'Do you offer WiFi?',
          answer: 'Yes! We provide free high-speed WiFi for all customers. The network name is "CozyCorner-Guest" and no password is required. Perfect for remote work, studying, or staying connected.'
        },
        {
          question: 'Are you wheelchair accessible?',
          answer: 'Yes, our cafe is fully wheelchair accessible with ramp access, wide doorways, accessible restrooms, and tables that accommodate wheelchairs.'
        }
      ]
    },
    {
      title: 'Menu & Dietary Options',
      questions: [
        {
          question: 'Do you have vegan and vegetarian options?',
          answer: 'Absolutely! We offer a variety of plant-based options including vegan pastries, plant-based milk alternatives (oat, almond, soy), and vegetarian food items. All items are clearly marked on our menu.'
        },
        {
          question: 'What dairy-free milk alternatives do you offer?',
          answer: 'We offer oat milk, almond milk, soy milk, and coconut milk. Oat milk is our most popular alternative and works great for latte art!'
        },
        {
          question: 'Do you have gluten-free options?',
          answer: 'Yes, we have several gluten-free pastries and food options available daily. Please ask our staff about today\'s gluten-free selections, and let us know about any severe allergies.'
        },
        {
          question: 'Can you accommodate food allergies?',
          answer: 'We take food allergies seriously and will do our best to accommodate your needs. Please inform our staff of any allergies when ordering, and we can provide ingredient information and suggest safe options.'
        }
      ]
    },
    {
      title: 'Orders & Reservations',
      questions: [
        {
          question: 'Can I place orders online?',
          answer: 'Yes! You can place orders through our website for both pickup and delivery. Orders are typically ready within 15-20 minutes during regular hours.'
        },
        {
          question: 'Do you take reservations?',
          answer: 'We accept reservations for parties of 4 or more, and we highly recommend them for weekend visits. You can make reservations through our website or by calling us at (555) 123-4567.'
        },
        {
          question: 'What is your cancellation policy for reservations?',
          answer: 'Reservations can be cancelled up to 2 hours before your scheduled time. We hold tables for 15 minutes past the reservation time before releasing them to walk-in customers.'
        },
        {
          question: 'Do you offer delivery?',
          answer: 'Yes, we offer delivery within a 3-mile radius of our location. Delivery is available through our website and popular delivery apps. Minimum order of $15 applies for delivery.'
        }
      ]
    },
    {
      title: 'Events & Services',
      questions: [
        {
          question: 'Can I host private events at your cafe?',
          answer: 'Yes! We offer our space for private events including birthday parties, business meetings, book clubs, and more. Please contact us at least 2 weeks in advance to discuss availability and arrangements.'
        },
        {
          question: 'Do you offer catering services?',
          answer: 'We provide catering for events of all sizes, from small office meetings to large celebrations. Our catering menu includes coffee service, pastries, sandwiches, and more. Contact us for a custom quote.'
        },
        {
          question: 'What events do you host regularly?',
          answer: 'We host monthly events including coffee cupping sessions, latte art workshops, acoustic music nights, book club meetings, and seasonal celebrations. Check our events page for upcoming activities.'
        },
        {
          question: 'Can I display my artwork in your cafe?',
          answer: 'We love supporting local artists! We rotate artwork displays monthly. If you\'re interested in showcasing your work, please email us with samples of your art and a brief artist statement.'
        }
      ]
    },
    {
      title: 'Coffee & Products',
      questions: [
        {
          question: 'Where do you source your coffee beans?',
          answer: 'We source our beans from sustainable farms around the world, working directly with farmers when possible. Our beans come from regions including Ethiopia, Colombia, Guatemala, and Brazil, all selected for quality and ethical practices.'
        },
        {
          question: 'Do you sell coffee beans to take home?',
          answer: 'Yes! We sell our signature blends and single-origin coffees in 12oz and 1lb bags. We can also grind them to your preferred coarseness for your brewing method at home.'
        },
        {
          question: 'What brewing methods do you use?',
          answer: 'We use espresso machines for our coffee drinks, pour-over methods for single-origin coffees, French press, and cold brew. Our baristas are trained in multiple brewing techniques to bring out the best in each coffee.'
        },
        {
          question: 'Do you offer coffee subscriptions?',
          answer: 'We\'re working on launching a coffee subscription service! Sign up for our newsletter to be notified when it becomes available. You\'ll be able to get our fresh-roasted beans delivered monthly.'
        }
      ]
    },
    {
      title: 'Loyalty & Gift Cards',
      questions: [
        {
          question: 'Do you have a loyalty program?',
          answer: 'Yes! Our loyalty card program gives you a free coffee after purchasing 9 coffees. Ask for your loyalty card on your next visit, and we\'ll start tracking your purchases.'
        },
        {
          question: 'Can I buy gift cards?',
          answer: 'Gift cards are available for purchase in-store in any denomination. They make perfect gifts for coffee lovers and never expire. We\'re working on digital gift cards for online purchase.'
        },
        {
          question: 'Do you offer student discounts?',
          answer: 'Yes! Students with valid ID receive 15% off their order. This discount applies to food and beverages but cannot be combined with other offers.'
        },
        {
          question: 'What other promotions do you offer?',
          answer: 'We have happy hour pricing (20% off beverages) from 2-4 PM daily, weekend brunch specials, and seasonal promotions. Follow us on social media or sign up for our newsletter to stay updated on current offers.'
        }
      ]
    }
  ];

  const allQuestions = faqCategories.flatMap((category, categoryIndex) =>
    category.questions.map((q, questionIndex) => ({
      ...q,
      id: `${categoryIndex}-${questionIndex}`,
      category: category.title
    }))
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-primary-800 text-white py-20">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Find quick answers to common questions about our cafe, menu, services, and policies. 
              Can't find what you're looking for? Feel free to contact us!
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Category Navigation */}
            <div className="lg:col-span-1">
              <div className="card p-6 sticky top-24">
                <h3 className="text-lg font-bold text-primary-800 mb-4">Categories</h3>
                <nav className="space-y-2">
                  {faqCategories.map((category, index) => (
                    <a
                      key={index}
                      href={`#category-${index}`}
                      className="block text-gray-600 hover:text-primary-600 py-2 px-3 rounded-lg hover:bg-primary-50 transition-colors"
                    >
                      {category.title}
                    </a>
                  ))}
                </nav>
                
                <div className="mt-8 p-4 bg-accent-50 rounded-lg">
                  <h4 className="font-semibold text-primary-800 mb-2">Still have questions?</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    We're here to help! Contact us for personalized assistance.
                  </p>
                  <button className="btn-primary text-sm px-4 py-2 w-full">
                    Contact Us
                  </button>
                </div>
              </div>
            </div>

            {/* FAQ Categories */}
            <div className="lg:col-span-3">
              <div className="space-y-12">
                {faqCategories.map((category, categoryIndex) => (
                  <div key={categoryIndex} id={`category-${categoryIndex}`}>
                    <h2 className="text-2xl font-bold text-primary-800 mb-6 pb-2 border-b-2 border-primary-200">
                      {category.title}
                    </h2>
                    
                    <div className="space-y-4">
                      {category.questions.map((item, questionIndex) => {
                        const itemId = `${categoryIndex}-${questionIndex}`;
                        const isOpen = openItems.has(itemId);
                        
                        return (
                          <div key={questionIndex} className="card overflow-hidden">
                            <button
                              onClick={() => toggleItem(itemId)}
                              className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                            >
                              <h3 className="text-lg font-semibold text-primary-800 pr-4">
                                {item.question}
                              </h3>
                              <svg
                                className={`w-5 h-5 text-primary-600 transform transition-transform duration-200 flex-shrink-0 ${
                                  isOpen ? 'rotate-180' : ''
                                }`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M19 9l-7 7-7-7"
                                />
                              </svg>
                            </button>
                            
                            <div
                              className={`overflow-hidden transition-all duration-300 ${
                                isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                              }`}
                            >
                              <div className="px-6 pb-4">
                                <div className="border-t border-gray-200 pt-4">
                                  <p className="text-gray-600 leading-relaxed">
                                    {item.answer}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-800 mb-4">Quick Actions</h2>
            <p className="text-lg text-gray-600">Common things our customers do</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card p-6 text-center hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-primary-800 mb-2">View Menu</h3>
              <p className="text-gray-600 text-sm mb-4">Browse our full menu of coffee, food, and treats</p>
              <button className="btn-outline text-sm px-4 py-2">View Menu</button>
            </div>
            
            <div className="card p-6 text-center hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-primary-800 mb-2">Order Online</h3>
              <p className="text-gray-600 text-sm mb-4">Skip the line and order for pickup or delivery</p>
              <button className="btn-outline text-sm px-4 py-2">Order Now</button>
            </div>
            
            <div className="card p-6 text-center hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 0V6a2 2 0 012-2h4a2 2 0 012 2v1m-6 0h8m-9 0v10a2 2 0 002 2h8a2 2 0 002-2V7H7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-primary-800 mb-2">Make Reservation</h3>
              <p className="text-gray-600 text-sm mb-4">Reserve a table for your visit</p>
              <button className="btn-outline text-sm px-4 py-2">Reserve Table</button>
            </div>
            
            <div className="card p-6 text-center hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-primary-800 mb-2">Contact Us</h3>
              <p className="text-gray-600 text-sm mb-4">Get in touch with questions or feedback</p>
              <button className="btn-outline text-sm px-4 py-2">Contact</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-800 text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold mb-4">Didn't Find Your Answer?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Our friendly team is always ready to help. Reach out to us and we'll get back to you as soon as possible.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-secondary text-lg px-8 py-4">
              Contact Us
            </button>
            <button className="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary-800">
              Call (555) 123-4567
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;