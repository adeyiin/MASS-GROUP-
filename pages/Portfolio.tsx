import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../constants';

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [currentSlide, setCurrentSlide] = useState(0);

  // Categories from screenshot
  const categories = [
    'All', 'Residential', 'Commercial', 'Towers',
    'Education', 'Industrial', 'Mega Projects', 'Hospitality'
  ];

  // Logic for filtering
  const filteredProjects = filter === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === filter || (filter === 'Mega Projects' && p.scale === '1/100')); // Mock logic for Mega

  // Mock Hero Slider Data (using existing projects to simulate Mega Projects)
  const heroProjects = PROJECTS.slice(0, 3);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroProjects.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroProjects.length) % heroProjects.length);
  };

  return (
    <div className="flex flex-col min-h-screen font-sans">
      {/* MEGA PROJECT HERO SLIDER */}
      <section className="relative h-[70vh] w-full bg-neutral-900 overflow-hidden group">
         {/* Background Image */}
         <div 
            className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out"
            style={{ 
                backgroundImage: `url(${heroProjects[currentSlide].image})`,
            }}
         >
            <div className="absolute inset-0 bg-black/40"></div>
         </div>

         {/* Content Overlay */}
         <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white p-6 mt-10">
            <h2 className="text-sm md:text-lg font-bold uppercase tracking-widest mb-4 drop-shadow-md">MEGA PROJECT</h2>
            <div className="max-w-4xl">
                 <h1 className="text-4xl md:text-6xl font-bold mb-2 drop-shadow-lg">{heroProjects[currentSlide].title}</h1>
                 <p className="text-lg md:text-xl font-light mb-4 drop-shadow-md">{heroProjects[currentSlide].client}</p>
                 <p className="text-sm md:text-base text-gray-200 max-w-2xl mx-auto line-clamp-2 drop-shadow-sm">
                    {heroProjects[currentSlide].description}
                    A landmark architectural achievement featuring state-of-the-art design and sustainable infrastructure, redefining the urban skyline with its innovative approach to modern living and workspace integration.
                 </p>
            </div>
         </div>

         {/* Navigation Buttons */}
         <button 
            onClick={prevSlide}
            className="absolute left-8 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-white/50 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
         >
            <ChevronLeft size={20} />
         </button>
         <button 
            onClick={nextSlide}
            className="absolute right-8 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200 transition-colors"
         >
            <ChevronRight size={20} />
         </button>

         {/* Dots */}
         <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {heroProjects.map((_, idx) => (
                <button 
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${currentSlide === idx ? 'bg-white w-4' : 'bg-white/50'}`}
                />
            ))}
         </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white relative">
         {/* Background decoration from screenshot (diagonal lines/shadows) */}
         <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gray-50 to-transparent pointer-events-none -z-0"></div>

         <div className="container mx-auto px-6 relative z-10">
            {/* Header */}
            <div className="text-center mb-12">
               <h2 className="text-3xl font-bold text-gray-900 inline-block border-b-4 border-red-600 pb-1 mb-4">All Projects</h2>
               <p className="text-gray-500">Browse our complete collection of architectural scale models across various categories.</p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap justify-center gap-3 mb-16">
               {categories.map((cat) => (
                  <button
                     key={cat}
                     onClick={() => setFilter(cat)}
                     className={`px-6 py-2 rounded-md text-xs font-bold uppercase tracking-wide border transition-all ${
                        filter === cat
                           ? 'bg-[#8B0000] text-white border-[#8B0000]'
                           : 'bg-white text-gray-500 border-gray-200 hover:border-red-300 hover:text-red-600'
                     }`}
                  >
                     {cat}
                  </button>
               ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
               {filteredProjects.map((project) => (
                  <div key={project.id} className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100 group hover:shadow-xl transition-shadow">
                     <div className="relative h-64 overflow-hidden">
                        <img 
                           src={project.image} 
                           alt={project.title} 
                           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                        />
                     </div>
                     <div className="p-6">
                        <h3 className="text-lg font-bold text-gray-900 mb-1">{project.title}</h3>
                        <p className="text-xs text-gray-500 mb-4">{project.client}</p>
                        
                        <div className="flex items-center gap-2 text-[10px] font-bold text-gray-600 mb-6 uppercase">
                           <span>Scale: <span className="text-[#8B0000]">{project.scale}</span></span>
                           <span className="text-gray-300">|</span>
                           <span className="text-[#8B0000]">{project.dimensions}</span>
                        </div>

                        <div className="flex justify-end">
                           <Link to="/portfolio" className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-600 transition-colors uppercase font-bold tracking-wider">
                              Learn More <ArrowRight size={12} />
                           </Link>
                        </div>
                     </div>
                  </div>
               ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center gap-2">
               <button className="w-8 h-8 flex items-center justify-center rounded-sm border border-gray-200 text-gray-400 hover:text-red-600 hover:border-red-600 transition-colors">
                  <ChevronLeft size={14} />
               </button>
               <button className="w-8 h-8 flex items-center justify-center rounded-sm bg-[#8B0000] text-white font-bold text-xs">1</button>
               <button className="w-8 h-8 flex items-center justify-center rounded-sm border border-gray-200 text-gray-600 font-bold text-xs hover:border-red-600 hover:text-red-600">2</button>
               <button className="w-8 h-8 flex items-center justify-center rounded-sm border border-gray-200 text-gray-600 font-bold text-xs hover:border-red-600 hover:text-red-600">3</button>
               <button className="w-8 h-8 flex items-center justify-center rounded-sm border border-gray-200 text-gray-400 hover:text-red-600 hover:border-red-600 transition-colors">
                  <ChevronRight size={14} />
               </button>
            </div>
         </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#fcecec] relative overflow-hidden">
         {/* Decorative geometric patterns */}
         <div className="absolute left-0 top-0 h-full w-48 opacity-20">
            <svg viewBox="0 0 100 100" className="h-full w-full fill-red-400">
               <path d="M0 0 L50 50 L0 100 Z" />
            </svg>
         </div>
         <div className="absolute left-0 top-0 h-full w-48 opacity-10 translate-x-12">
            <svg viewBox="0 0 100 100" className="h-full w-full fill-red-400">
               <path d="M0 0 L50 50 L0 100 Z" />
            </svg>
         </div>
         
         <div className="container mx-auto px-6 text-center relative z-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Want to see your vision in 3D?</h2>
            <p className="text-gray-500 text-sm mb-8 max-w-lg mx-auto">
               Let us bring your architectural project to life with a premium scale model that exceeds expectations.
            </p>
            
            <div className="flex justify-center gap-4">
               <Link to="/brochure" className="px-8 py-3 text-xs font-bold uppercase tracking-wider text-[#8B0000] border border-[#8B0000] hover:bg-white transition-colors rounded-sm bg-transparent">
                  Download Brochure
               </Link>
               <Link to="/contact" className="px-10 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#580000] hover:bg-[#3d0000] transition-colors rounded-sm shadow-md">
                  Get a Quote
               </Link>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Portfolio;