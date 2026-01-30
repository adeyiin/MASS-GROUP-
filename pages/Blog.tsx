import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BLOGS } from '../constants';
import { Search, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const Blog: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    'All',
    'Projects',
    'Architecture Tips',
    'Industry News',
    'Model Making Techniques'
  ];

  const filteredBlogs = BLOGS.filter(blog => {
    const matchesCategory = filter === 'All' || blog.category === filter;
    const matchesSearch = blog.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col font-sans bg-white">
      {/* Hero Section */}
      <section className="relative h-[40vh] bg-neutral-900 flex flex-col justify-center items-center text-center px-4">
        {/* Blurry Background */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2089&auto=format&fit=crop')] bg-cover bg-center opacity-40 blur-sm"></div>
        <div className="absolute inset-0 bg-black/50"></div>
        
        <div className="relative z-10 text-white">
           <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Blog</h1>
           <p className="text-gray-200 text-lg font-light tracking-wide max-w-xl mx-auto">Latest updates, tips, and project stories from Mass Group</p>
        </div>
      </section>

      {/* Controls Section: Search & Filter */}
      <section className="py-12 border-b border-gray-100">
        <div className="container mx-auto px-6">
           <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              
              {/* Search Bar */}
              <div className="relative w-full md:w-80">
                 <input 
                   type="text" 
                   placeholder="Search articles..." 
                   className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-sm focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-colors text-sm"
                   value={searchTerm}
                   onChange={(e) => setSearchTerm(e.target.value)}
                 />
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              </div>

              {/* Filters */}
              <div className="flex flex-wrap justify-center gap-3">
                 {categories.map(cat => (
                   <button
                     key={cat}
                     onClick={() => setFilter(cat)}
                     className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                       filter === cat 
                       ? 'bg-[#8B0000] text-white border-[#8B0000]' 
                       : 'bg-white text-gray-500 border-gray-200 hover:border-red-300 hover:text-red-600'
                     }`}
                   >
                     {cat}
                   </button>
                 ))}
              </div>
           </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((blog) => (
              <article key={blog.id} className="flex flex-col bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100 overflow-hidden group">
                {/* Image */}
                <Link to={`/blog/${blog.id}`} className="h-56 overflow-hidden block">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </Link>
                
                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                   {/* Tags */}
                   <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 bg-[#fff0f0] text-[#D00000] text-[10px] font-bold uppercase rounded-full">
                        {blog.category}
                      </span>
                      <span className="text-[10px] text-gray-400 font-medium">
                        {blog.date}
                      </span>
                   </div>

                   <Link to={`/blog/${blog.id}`} className="block">
                     <h3 className="text-xl font-bold text-gray-900 mb-3 leading-snug line-clamp-2 group-hover:text-[#D00000] transition-colors">
                       {blog.title}
                     </h3>
                   </Link>
                   
                   <p className="text-sm text-gray-500 mb-6 line-clamp-3 leading-relaxed">
                     {blog.excerpt}
                   </p>

                   <div className="mt-auto">
                     <Link to={`/blog/${blog.id}`} className="flex items-center gap-1 text-xs font-bold text-[#D00000] uppercase tracking-wide group-hover:gap-2 transition-all">
                       Read More <ArrowRight size={12} />
                     </Link>
                   </div>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-3 mt-20">
             <button className="w-10 h-10 flex items-center justify-center rounded-sm border border-gray-200 text-gray-400 hover:text-red-600 hover:border-red-600 transition-colors">
                <ChevronLeft size={16} />
             </button>
             <button className="w-10 h-10 flex items-center justify-center rounded-sm bg-[#8B0000] text-white font-bold text-sm shadow-md">1</button>
             <button className="w-10 h-10 flex items-center justify-center rounded-sm border border-gray-200 text-gray-600 font-bold text-sm hover:border-red-600 hover:text-red-600 transition-colors">2</button>
             <button className="w-10 h-10 flex items-center justify-center rounded-sm border border-gray-200 text-gray-600 font-bold text-sm hover:border-red-600 hover:text-red-600 transition-colors">3</button>
             <button className="w-10 h-10 flex items-center justify-center rounded-sm border border-gray-200 text-gray-400 hover:text-red-600 hover:border-red-600 transition-colors">
                <ChevronRight size={16} />
             </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-[#fcecec]">
         <div className="container mx-auto px-6 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Stay Updated with Our Insights</h2>
            <p className="text-gray-500 mb-8 max-w-lg mx-auto text-sm">
               Subscribe to our newsletter for latest updates on projects and architecture trends
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-xl mx-auto">
               <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="w-full px-4 py-3 bg-[#f5f5f5] border border-gray-200 rounded-sm focus:outline-none focus:border-red-600 text-sm"
               />
               <button className="w-full sm:w-auto px-8 py-3 bg-[#580000] text-white font-bold text-xs uppercase tracking-wider rounded-sm hover:bg-[#3d0000] transition-colors shadow-md">
                  Subscribe
               </button>
            </div>
         </div>
      </section>

    </div>
  );
};

export default Blog;