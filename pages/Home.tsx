import React from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS, TESTIMONIALS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col font-sans">
      
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full bg-neutral-900 overflow-hidden">
        {/* Background Image of Crowd */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1531058098628-2f8e6400f95b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-60"></div>
        {/* Dark Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/30"></div>
        
        <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center items-center text-center">
          <div className="max-w-4xl space-y-4">
            <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight drop-shadow-lg">
              At Mass, we turn your vision into reality
            </h1>
            <p className="text-gray-200 text-xl md:text-2xl font-light tracking-wide drop-shadow-md">
              one scale model at a time
            </p>
            <div className="pt-8">
              <Link to="/contact" className="bg-white text-neutral-900 px-10 py-4 rounded-sm font-bold uppercase tracking-wider text-sm hover:bg-gray-100 transition-all shadow-xl">
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
        
        {/* Top Right Logo Watermark */}
        <div className="absolute top-8 right-8 z-10 hidden md:block opacity-80">
           <div className="w-16 h-12 bg-white/20 backdrop-blur-sm rounded-sm flex items-center justify-center text-white font-bold border border-white/30">
             TV
           </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Left Column: Text Content */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-1 inline-block border-b-4 border-transparent">
                  About Us
                </h2>
                <div className="w-16 h-1 bg-red-600 mb-6"></div>
              </div>

              <h3 className="text-xl font-bold text-gray-800 leading-relaxed">
                We create architectural models that exceed expectations
              </h3>
              
              <p className="text-gray-600 leading-relaxed text-sm">
                For over three decades, we have been the trusted partner for architects, developers, and designers worldwide. Our team combines traditional craftsmanship with cutting-edge technology to deliver precision-crafted models.
              </p>
              
              <div className="space-y-6 pt-4">
                <h4 className="font-bold text-[#580000] text-lg">Our History</h4>
                
                {/* Timeline */}
                <div className="relative border-l-2 border-red-200 ml-2 space-y-8 py-2">
                   {/* Item 1 */}
                   <div className="relative pl-8">
                      <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#8B0000] border-2 border-white shadow-sm"></div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-[#8B0000] font-bold">1992</span>
                        <span className="text-gray-500 text-xs">(Started in Egypt)</span>
                      </div>
                   </div>
                   {/* Item 2 */}
                   <div className="relative pl-8">
                      <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#8B0000] border-2 border-white shadow-sm"></div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-[#8B0000] font-bold">1994</span>
                        <span className="text-gray-500 text-xs">(Early Growth)</span>
                      </div>
                   </div>
                   {/* Item 3 */}
                   <div className="relative pl-8">
                      <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#8B0000] border-2 border-white shadow-sm"></div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-[#8B0000] font-bold">1996</span>
                        <span className="text-gray-500 text-xs">(Team Expansion)</span>
                      </div>
                   </div>
                </div>

                <div className="pt-4">
                  <Link to="/about" className="inline-flex items-center gap-2 bg-[#580000] text-white px-6 py-3 rounded-sm font-bold uppercase text-xs tracking-wider hover:bg-[#3d0000] transition-colors shadow-lg">
                    Learn More <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column: Image Composition */}
            <div className="relative mt-8 lg:mt-0">
               {/* Red Border Line SVG/Div */}
               <div className="absolute inset-0 border-2 border-red-600 rounded-xl translate-x-4 -translate-y-4 z-0 hidden md:block"></div>
               
               <div className="relative z-10 bg-white p-1 rounded-xl overflow-hidden shadow-2xl h-full flex flex-col">
                  {/* Top Image: Group Photo */}
                  <div className="h-1/2 overflow-hidden border-b-2 border-white">
                     <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2000&auto=format&fit=crop" alt="Team" className="w-full h-full object-cover" />
                  </div>
                  {/* Bottom Image: Stadium */}
                  <div className="h-1/2 overflow-hidden">
                     <img src="https://images.unsplash.com/photo-1479888230021-c24f136d849f?q=80&w=2000&auto=format&fit=crop" alt="Stadium Model" className="w-full h-full object-cover" />
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24 bg-gradient-to-b from-red-50 via-[#fff0f0] to-white">
        <div className="container mx-auto px-6 text-center">
           <div className="mb-12 flex flex-col items-center">
             <h2 className="text-3xl font-bold text-gray-900 mb-2">Our Experience</h2>
             <div className="w-16 h-1 bg-red-600 mb-6"></div>
             <p className="text-gray-600 max-w-xl">
               MASS group is an Architectural Scaled Model Builders Company. Establish in 1992, located in Egypt.
             </p>
           </div>

           <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {[
                { num: '30+', text: 'Years of Experience' },
                { num: '200+', text: 'Clients' },
                { num: '300+', text: 'Projects Completed' },
                { num: '30+', text: 'Achievements' },
              ].map((item, idx) => (
                <div key={idx} className="bg-[#fff5f5] border border-red-200 p-8 rounded-lg shadow-[0_4px_0px_rgb(220,38,38)] hover:-translate-y-1 transition-transform">
                   <div className="text-4xl md:text-5xl font-extrabold text-[#D00000] mb-3">{item.num}</div>
                   <div className="text-xs md:text-sm font-bold text-gray-800 uppercase tracking-tight">{item.text}</div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Our Projects Section */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-6">
           <div className="flex flex-col items-center mb-16">
             <h2 className="text-3xl font-bold text-gray-900 mb-2">Our Projects</h2>
             <div className="w-16 h-1 bg-red-600"></div>
           </div>

           <div className="relative px-4 md:px-12">
             {/* Navigation Arrows */}
             <button className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-red-300 text-red-600 flex items-center justify-center hover:bg-red-50 z-10 bg-white shadow-sm">
               <ChevronLeft size={20} />
             </button>
             <button className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#8B0000] text-white flex items-center justify-center hover:bg-[#600000] z-10 shadow-md">
               <ChevronRight size={20} />
             </button>

             {/* Projects Grid */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {PROJECTS.slice(0, 3).map((project) => (
                 <div key={project.id} className="bg-white rounded-md shadow-lg overflow-hidden border border-gray-100 flex flex-col group">
                    <div className="h-56 overflow-hidden relative">
                       <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                       <h3 className="text-lg font-bold text-gray-900">{project.title}</h3>
                       <p className="text-xs text-gray-500 mb-4">{project.client}</p>
                       
                       <div className="flex items-center gap-4 text-[10px] text-gray-600 font-semibold uppercase tracking-wide mb-6">
                         <span>Scale: <span className="text-[#8B0000]">{project.scale}</span></span>
                         <span className="text-gray-300">|</span>
                         <span>{project.dimensions}</span>
                       </div>

                       <div className="mt-auto flex justify-end">
                          <Link to="/portfolio" className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-600 transition-colors uppercase font-bold tracking-wider">
                            Learn More <ArrowRight size={12} />
                          </Link>
                       </div>
                    </div>
                 </div>
               ))}
             </div>

             {/* Pagination Dots */}
             <div className="flex justify-center gap-2 mt-12">
                <div className="w-2 h-2 rounded-full bg-[#8B0000]"></div>
                <div className="w-2 h-2 rounded-full bg-red-200"></div>
                <div className="w-2 h-2 rounded-full bg-red-200"></div>
             </div>
           </div>
        </div>
      </section>

      {/* Customer's Feedback */}
      <section className="py-24 bg-gray-50 relative overflow-hidden">
        {/* Background diagonal elements (simulated) */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600 rotate-45 translate-x-1/2 -translate-y-1/2"></div>
           <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-red-600 rotate-45 -translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
           <div className="flex flex-col items-center mb-16">
             <h2 className="text-3xl font-bold text-gray-900 mb-2">Customer's Feedback</h2>
             <div className="w-16 h-1 bg-red-600"></div>
           </div>

           <div className="relative px-4 md:px-12">
              <button className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-red-300 text-red-600 flex items-center justify-center hover:bg-red-50 z-10 bg-white">
                <ChevronLeft size={20} />
              </button>
              <button className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#8B0000] text-white flex items-center justify-center hover:bg-[#600000] z-10">
                <ChevronRight size={20} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {TESTIMONIALS.map((t) => (
                  <div key={t.id} className="flex flex-col">
                     {/* Quote Box */}
                     <div className="bg-[#fff0f0] p-6 rounded-lg relative mb-6 min-h-[160px] flex items-center">
                        <div className="absolute top-4 right-4 opacity-10">
                           <svg width="40" height="40" viewBox="0 0 24 24" fill="#8B0000" xmlns="http://www.w3.org/2000/svg">
                              <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.01697 21L5.01697 18C5.01697 16.8954 5.9124 16 7.01697 16H10.017C10.5693 16 11.017 15.5523 11.017 15V9C11.017 8.44772 10.5693 8 10.017 8H6.01697C5.46468 8 5.01697 8.44772 5.01697 9V11C5.01697 11.5523 4.56925 12 4.01697 12H3.01697V5H13.017V15C13.017 18.3137 10.3307 21 7.01697 21H5.01697Z"/>
                           </svg>
                        </div>
                        <p className="text-gray-600 text-xs leading-relaxed relative z-10">
                          {t.content}
                        </p>
                     </div>
                     
                     {/* User Info */}
                     <div className="flex items-center gap-4 px-2">
                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                           <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                           <h4 className="font-bold text-gray-900 text-sm">{t.name}</h4>
                           <p className="text-xs text-gray-500">{t.role}</p>
                        </div>
                     </div>
                  </div>
                ))}
              </div>

               {/* Pagination Dots */}
             <div className="flex justify-center gap-2 mt-12">
                <div className="w-2 h-2 rounded-full bg-[#8B0000]"></div>
                <div className="w-2 h-2 rounded-full bg-red-200"></div>
                <div className="w-2 h-2 rounded-full bg-red-200"></div>
             </div>
           </div>
        </div>
      </section>

    </div>
  );
};

export default Home;