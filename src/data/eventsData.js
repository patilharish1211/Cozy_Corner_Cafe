export const eventsData = {
  upcomingEvents: [
    {
      id: 1,
      title: 'Coffee Cupping Workshop',
      date: '2024-02-15',
      time: '2:00 PM - 4:00 PM',
      price: '$25',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Learn the art of coffee tasting with our expert roaster. Discover the subtle flavors and aromas that make each coffee unique.',
      capacity: 12,
      registered: 8,
      category: 'workshop',
      featured: true
    },
    {
      id: 2,
      title: 'Acoustic Night with Local Artists',
      date: '2024-02-18',
      time: '7:00 PM - 9:00 PM',
      price: 'Free',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Enjoy an evening of live acoustic music featuring talented local musicians. Perfect atmosphere for a relaxing night out.',
      capacity: 40,
      registered: 25,
      category: 'music',
      featured: true
    },
    {
      id: 3,
      title: 'Latte Art Masterclass',
      date: '2024-02-22',
      time: '10:00 AM - 12:00 PM',
      price: '$35',
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Master the art of creating beautiful latte designs. Learn from our skilled baristas and impress your friends with your new skills.',
      capacity: 8,
      registered: 6,
      category: 'workshop',
      featured: false
    },
    {
      id: 4,
      title: 'Book Club Meeting',
      date: '2024-02-25',
      time: '6:00 PM - 8:00 PM',
      price: 'Free',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Join our monthly book club discussion. This month we\'re reading "The Seven Husbands of Evelyn Hugo". New members welcome!',
      capacity: 15,
      registered: 12,
      category: 'social',
      featured: false
    },
    {
      id: 5,
      title: 'Valentine\'s Day Special Dinner',
      date: '2024-02-14',
      time: '6:00 PM - 10:00 PM',
      price: '$75 per couple',
      image: 'https://images.unsplash.com/photo-1518291344630-4857135fb581?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Celebrate love with a special 3-course dinner featuring seasonal ingredients and wine pairings. Reservations required.',
      capacity: 20,
      registered: 18,
      category: 'special',
      featured: true
    },
    {
      id: 6,
      title: 'Sunday Brunch & Jazz',
      date: '2024-02-26',
      time: '11:00 AM - 2:00 PM',
      price: '$28',
      image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Indulge in our special brunch menu while enjoying smooth jazz performances. The perfect way to spend your Sunday.',
      capacity: 35,
      registered: 22,
      category: 'music',
      featured: false
    }
  ],
  pastEvents: [
    {
      id: 7,
      title: 'New Year Coffee Tasting',
      date: '2024-01-15',
      time: '3:00 PM - 5:00 PM',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Started the year with an amazing coffee tasting session featuring beans from around the world.',
      attendees: 15,
      category: 'workshop'
    },
    {
      id: 8,
      title: 'Holiday Cookie Decorating',
      date: '2023-12-20',
      time: '2:00 PM - 4:00 PM',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Families came together to decorate holiday cookies and create sweet memories.',
      attendees: 25,
      category: 'family'
    }
  ],
  offers: [
    {
      id: 1,
      title: 'Happy Hour Special',
      description: '20% off all beverages from 2-4 PM daily',
      validUntil: '2024-03-31',
      code: 'HAPPY20',
      type: 'discount',
      featured: true
    },
    {
      id: 2,
      title: 'Loyalty Card Program',
      description: 'Buy 9 coffees, get the 10th free! Ask for your loyalty card today.',
      validUntil: 'Ongoing',
      code: null,
      type: 'loyalty',
      featured: true
    },
    {
      id: 3,
      title: 'Student Discount',
      description: '15% off with valid student ID',
      validUntil: 'Ongoing',
      code: 'STUDENT15',
      type: 'discount',
      featured: false
    },
    {
      id: 4,
      title: 'Weekend Brunch Deal',
      description: 'Free pastry with any brunch entrée on weekends',
      validUntil: '2024-02-29',
      code: 'BRUNCH',
      type: 'combo',
      featured: true
    }
  ]
};