import React, { useState } from 'react';
import { blogData } from '../../data/blogData';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const allPosts = [...blogData.featuredPosts, ...blogData.recentPosts];
  
  const filteredPosts = allPosts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || 
      post.category.toLowerCase().replace(/\s+/g, '-') === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const handleReadMore = (postId) => {
    alert(`Full article view would be implemented here for post ${postId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-primary-800 text-white py-20">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Blog & News</h1>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Stay updated with the latest from Cozy Corner - from coffee culture insights 
              to community stories and behind-the-scenes glimpses.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 pl-12 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-accent-500"
                />
                <svg
                  className="absolute left-4 top-3.5 h-5 w-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {!searchTerm && selectedCategory === 'all' && (
        <section className="section-padding bg-white">
          <div className="container-max">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary-800 mb-4">Featured Articles</h2>
              <p className="text-lg text-gray-600">Our most popular and recent stories</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Featured Post */}
              <div className="lg:col-span-2">
                <div className="card overflow-hidden group cursor-pointer" onClick={() => handleReadMore(blogData.featuredPosts[0].id)}>
                  <div className="relative">
                    <img
                      src={blogData.featuredPosts[0].image}
                      alt={blogData.featuredPosts[0].title}
                      className="w-full h-64 lg:h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-accent-500 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
                        Featured
                      </span>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center text-sm text-gray-600 mb-3">
                      <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full mr-3">
                        {blogData.featuredPosts[0].category}
                      </span>
                      <span>{formatDate(blogData.featuredPosts[0].date)}</span>
                      <span className="mx-2">•</span>
                      <span>{blogData.featuredPosts[0].readTime}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-primary-800 mb-4 group-hover:text-primary-600 transition-colors">
                      {blogData.featuredPosts[0].title}
                    </h3>
                    <p className="text-gray-600 mb-4">{blogData.featuredPosts[0].excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">By {blogData.featuredPosts[0].author}</span>
                      <button className="text-primary-600 hover:text-primary-700 font-medium">
                        Read More →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Secondary Featured Posts */}
              <div className="space-y-6">
                {blogData.featuredPosts.slice(1, 3).map((post) => (
                  <div key={post.id} className="card overflow-hidden group cursor-pointer" onClick={() => handleReadMore(post.id)}>
                    <div className="flex">
                      <div className="w-1/3">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="w-2/3 p-4">
                        <div className="text-xs text-gray-600 mb-2">
                          <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded mr-2">
                            {post.category}
                          </span>
                          <span>{post.readTime}</span>
                        </div>
                        <h4 className="text-lg font-semibold text-primary-800 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
                          {post.title}
                        </h4>
                        <p className="text-sm text-gray-600 line-clamp-2">{post.excerpt}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* All Posts */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Main Content */}
            <div className="lg:w-2/3">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-primary-800">
                  {searchTerm ? `Search Results for "${searchTerm}"` : 'All Articles'}
                </h2>
                <span className="text-gray-600">{filteredPosts.length} articles</span>
              </div>
              
              {/* Category Filter */}
              <div className="flex flex-wrap gap-3 mb-8">
                {blogData.categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                      selectedCategory === category.id
                        ? 'bg-primary-600 text-white shadow-lg'
                        : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
                    }`}
                  >
                    {category.name} ({category.count})
                  </button>
                ))}
              </div>
              
              {/* Posts Grid */}
              <div className="space-y-8">
                {filteredPosts.map((post) => (
                  <div key={post.id} className="card overflow-hidden group cursor-pointer" onClick={() => handleReadMore(post.id)}>
                    <div className="md:flex">
                      <div className="md:w-1/3">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-48 md:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="md:w-2/3 p-6">
                        <div className="flex items-center text-sm text-gray-600 mb-3">
                          <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full mr-3">
                            {post.category}
                          </span>
                          <span>{formatDate(post.date)}</span>
                          <span className="mx-2">•</span>
                          <span>{post.readTime}</span>
                          {post.featured && (
                            <>
                              <span className="mx-2">•</span>
                              <span className="text-accent-600 font-medium">Featured</span>
                            </>
                          )}
                        </div>
                        <h3 className="text-xl font-bold text-primary-800 mb-3 group-hover:text-primary-600 transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 mb-4">{post.excerpt}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">By {post.author}</span>
                          <div className="flex items-center space-x-2">
                            {post.tags.slice(0, 3).map((tag) => (
                              <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {filteredPosts.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">No articles found</h3>
                  <p className="text-gray-500">Try adjusting your search or category filter</p>
                </div>
              )}
            </div>
            
            {/* Sidebar */}
            <div className="lg:w-1/3">
              <div className="space-y-8">
                {/* Popular Tags */}
                <div className="card p-6">
                  <h3 className="text-lg font-bold text-primary-800 mb-4">Popular Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {blogData.popularTags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => setSearchTerm(tag)}
                        className="text-sm bg-gray-100 hover:bg-primary-100 text-gray-700 hover:text-primary-800 px-3 py-1 rounded-full transition-colors"
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Recent Posts */}
                <div className="card p-6">
                  <h3 className="text-lg font-bold text-primary-800 mb-4">Recent Posts</h3>
                  <div className="space-y-4">
                    {blogData.recentPosts.slice(0, 4).map((post) => (
                      <div key={post.id} className="flex space-x-3 cursor-pointer group" onClick={() => handleReadMore(post.id)}>
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h4 className="text-sm font-semibold text-primary-800 group-hover:text-primary-600 transition-colors line-clamp-2">
                            {post.title}
                          </h4>
                          <p className="text-xs text-gray-500 mt-1">{formatDate(post.date)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Newsletter Signup */}
                <div className="card p-6 bg-primary-50">
                  <h3 className="text-lg font-bold text-primary-800 mb-4">Stay Updated</h3>
                  <p className="text-gray-600 mb-4">Get the latest articles and cafe news delivered to your inbox.</p>
                  <div className="space-y-3">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    <button className="btn-primary w-full">
                      Subscribe
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-800 text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold mb-4">Visit Us Today</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Experience the stories, flavors, and community spirit that inspire our blog posts. 
            Come taste the passion behind every article.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-secondary text-lg px-8 py-4">
              View Menu
            </button>
            <button className="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary-800">
              Make Reservation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;