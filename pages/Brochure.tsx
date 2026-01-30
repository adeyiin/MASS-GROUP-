import React from 'react';
import { Download, FileText } from 'lucide-react';

const Brochure: React.FC = () => {
  const contentItems = [
    {
      id: 1,
      title: 'Company Overview',
      description: 'Learn about Mass Group\'s history, vision, and commitment to excellence in architectural model making.'
    },
    {
      id: 2,
      title: 'Services & Capabilities',
      description: 'Explore our comprehensive range of services including residential, commercial, towers, and mega projects.'
    },
    {
      id: 3,
      title: 'Selected Projects',
      description: 'View our portfolio of award-winning projects and see the quality and precision we deliver.'
    },
    {
      id: 4,
      title: 'Team Expertise',
      description: 'Meet our team of 100+ skilled craftspeople and learn about our advanced technologies and techniques.'
    },
    {
      id: 5,
      title: 'Process & Technology',
      description: 'Understand our systematic approach from concept to completion using cutting-edge tools.'
    },
    {
      id: 6,
      title: 'Client Testimonials',
      description: 'Read what our 500+ clients say about working with Mass Group on their projects.'
    }
  ];

  return (
    <div className="flex flex-col font-sans">
      {/* Hero Section */}
      <section className="relative h-[45vh] w-full bg-neutral-900 overflow-hidden flex items-center justify-center text-center">
        {/* Background Image */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1553484771-371a605b060b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-60"></div>
        <div className="absolute inset-0 bg-black/50"></div>
        
        <div className="relative z-10 container mx-auto px-6">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">Download Our Brochure</h1>
          <p className="text-lg md:text-xl text-gray-200 font-light max-w-2xl mx-auto">
            Access our complete portfolio and services brochure in PDF format
          </p>
        </div>
      </section>

      {/* Brochure Preview & Download Section */}
      <section className="bg-white pb-20 pt-16 relative">
        <div className="container mx-auto px-6 flex flex-col items-center">
            
            {/* Brochure Cover Card */}
            <div className="relative w-full max-w-[320px] mb-10 transform hover:scale-105 transition-transform duration-500">
               <div className="aspect-[1/1.414] bg-[#750000] rounded-lg shadow-2xl flex flex-col items-center justify-center p-8 text-center text-white border-r-8 border-b-8 border-[#4a0000] relative overflow-hidden">
                   {/* Decorative Shine */}
                   <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
                   
                   {/* Logo */}
                   <div className="mb-8 flex flex-col items-center">
                        <svg width="50" height="50" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-2">
                            <path d="M10 30L20 10L30 30" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M5 30H35" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                        <div className="text-2xl font-bold leading-none">MASS</div>
                        <div className="text-[10px] tracking-[0.3em] font-bold uppercase">GROUP</div>
                   </div>

                   <h2 className="text-2xl font-bold mb-2">Company<br/>Brochure</h2>
                   <div className="w-8 h-0.5 bg-white/50 mb-4 mx-auto"></div>
                   <p className="text-[10px] uppercase tracking-widest text-gray-200 mb-12">Architectural Model Making</p>
                   
                   <p className="text-[10px] text-gray-400 mt-auto font-medium">2024 Edition</p>
               </div>
            </div>

            {/* File Info */}
            <div className="flex items-center gap-6 text-xs font-bold text-gray-500 mb-6 uppercase tracking-wider">
                <div className="flex items-center gap-2">
                    <FileText size={16} className="text-[#8B0000]" />
                    <span>PDF Format</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-gray-300"></div>
                <div className="flex items-center gap-2">
                    <Download size={16} className="text-[#8B0000]" />
                    <span>15.2 MB</span>
                </div>
            </div>

            <p className="text-center text-gray-500 text-sm max-w-lg mb-8 leading-relaxed">
               Download our comprehensive brochure to explore our full range of services, view our portfolio, and learn about our expertise in architectural model making.
            </p>

            <button className="bg-[#580000] text-white px-10 py-4 rounded-sm font-bold uppercase tracking-wider text-xs flex items-center gap-2 hover:bg-[#3d0000] transition-colors shadow-lg">
                <Download size={16} />
                Download PDF Brochure
            </button>
        </div>
      </section>

      {/* What's Inside Section */}
      <section className="py-20 bg-[#fff0f0]">
         <div className="container mx-auto px-6">
            <div className="text-center mb-16">
               <h2 className="text-3xl font-bold text-gray-900 mb-4">What's Inside the Brochure</h2>
               <p className="text-gray-500 text-sm max-w-xl mx-auto">
                 Our brochure provides a comprehensive overview of our company, services, and the exceptional quality we deliver.
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {contentItems.map((item) => (
                    <div key={item.id} className="bg-white p-8 rounded-lg shadow-sm border border-red-50 flex items-start gap-5 hover:shadow-md transition-shadow">
                        <div className="w-8 h-8 rounded-full bg-[#8B0000] text-white flex items-center justify-center font-bold text-sm shrink-0 mt-0.5 shadow-sm">
                            {item.id}
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 mb-2 text-sm uppercase tracking-wide">{item.title}</h3>
                            <p className="text-xs text-gray-500 leading-relaxed">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
         </div>
      </section>
    </div>
  );
};

export default Brochure;