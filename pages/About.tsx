import React from 'react';
import { ArrowRight, Star, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TEAM, HISTORY_ITEMS, VISION_ITEMS, CLIENTS } from '../constants';

const About: React.FC = () => {
  // Split history into two rows for the snake layout
  const topRowHistory = HISTORY_ITEMS.slice(0, 5);
  const bottomRowHistory = HISTORY_ITEMS.slice(5, 10).reverse(); // Reverse for display order L->R visually on bottom row usually goes R->L, but let's follow screenshot flow: 2025 is left, 2011 is right.

  return (
    <div className="flex flex-col font-sans">
      
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full bg-neutral-900 flex items-center justify-center">
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2089&auto=format&fit=crop')] bg-cover bg-center opacity-50"></div>
         <div className="absolute inset-0 bg-black/60"></div>
         <div className="relative z-10 text-center text-white px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
            <p className="text-xl md:text-2xl font-light tracking-wide text-gray-200">Masters of Architectural Excellence Since 1994</p>
         </div>
         {/* Top right corner code icon decoration from design */}
         <div className="absolute top-8 right-8 bg-[#00C853] p-2 rounded-sm hidden md:block">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
               <polyline points="16 18 22 12 16 6"></polyline>
               <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
         </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text Content */}
            <div>
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-gray-900 inline-block border-b-4 border-red-600 pb-1">who We Are</h2>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-6 leading-relaxed">
                Mass Group is proud to be the leading architectural model-making company in Egypt.
              </h3>
              
              <div className="space-y-4">
                {[
                  "Commitment to excellence, precision, and innovation.",
                  "Delivering high-quality projects using advanced technology and premium materials.",
                  "Setting new standards in architectural model-making.",
                  "Bringing visionary concepts to life with clarity and professionalism.",
                  "Transforming visionary concepts into tangible, clear models."
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    {/* Custom red cross/star icon */}
                    <div className="mt-1 shrink-0">
                       <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M7 0V14M0 7H14" stroke="#DC2626" strokeWidth="2.5"/>
                       </svg>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Overlapping Images */}
            <div className="relative h-[400px] mt-8 lg:mt-0">
               {/* Background Image (Top Right) */}
               <div className="absolute top-0 right-0 w-3/4 h-3/4 rounded-xl overflow-hidden shadow-lg z-0">
                  <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop" alt="Building Model" className="w-full h-full object-cover" />
               </div>
               {/* Foreground Image (Bottom Left) */}
               <div className="absolute bottom-0 left-0 w-3/4 h-3/4 rounded-xl overflow-hidden shadow-2xl z-10 border-4 border-white">
                  <img src="https://images.unsplash.com/photo-1558442074-3c19857bc1d7?q=80&w=1000&auto=format&fit=crop" alt="City Model" className="w-full h-full object-cover" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Clients Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 text-center">
           <div className="mb-12">
             <h2 className="text-3xl font-bold text-gray-900 inline-block border-b-4 border-red-600 pb-1 mb-4">Our Clients</h2>
             <p className="text-gray-600">Trusted by 500+ Leading Developers & Architectural Firms</p>
           </div>
           
           <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
              {CLIENTS.map((client) => (
                <div key={client.id} className="w-24 h-16 md:w-32 md:h-20 flex items-center justify-center">
                   <img src={client.logo} alt={client.name} className="max-w-full max-h-full object-contain" />
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Our History Section */}
      <section className="py-24 bg-[#fff5f5]/30">
         <div className="container mx-auto px-6">
            <div className="text-center mb-16">
               <h2 className="text-3xl font-bold text-gray-900 inline-block border-b-4 border-red-600 pb-1 mb-4">Our History</h2>
               <p className="text-gray-600">Masters of Architectural Excellence Since 1994</p>
            </div>

            {/* Timeline Container */}
            <div className="relative max-w-6xl mx-auto">
               
               {/* Dashed Line SVG Background */}
               <div className="absolute inset-0 pointer-events-none hidden md:block">
                  <svg className="w-full h-full" preserveAspectRatio="none">
                     {/* Top Row Line */}
                     <path d="M100 80 H1000" vectorEffect="non-scaling-stroke" stroke="#8B0000" strokeWidth="1" strokeDasharray="6 4" fill="none" />
                     {/* Vertical Connector */}
                     <path d="M1000 80 V250" vectorEffect="non-scaling-stroke" stroke="#8B0000" strokeWidth="1" strokeDasharray="6 4" fill="none" />
                     {/* Bottom Row Line */}
                     <path d="M1000 250 H100" vectorEffect="non-scaling-stroke" stroke="#8B0000" strokeWidth="1" strokeDasharray="6 4" fill="none" />
                     {/* Arrows */}
                     <path d="M1000 250 L995 245 M1000 250 L995 255" stroke="#8B0000" strokeWidth="1" fill="none" />
                  </svg>
               </div>

               <div className="flex flex-col gap-24">
                  {/* Top Row */}
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative z-10">
                     {topRowHistory.map((item, idx) => (
                        <div key={idx} className="flex flex-col items-center">
                           <div className="bg-white rounded-xl shadow-lg border border-red-100 p-1 w-full max-w-[200px] h-[160px] flex flex-col">
                              <div className="bg-[#8B0000] text-white text-center py-1 rounded-t-lg font-bold text-sm">
                                 {item.year}
                              </div>
                              <div className="p-4 text-center flex-grow flex flex-col justify-center items-center">
                                 <h4 className="font-bold text-xs mb-2 text-gray-900">{item.title}</h4>
                                 <p className="text-[10px] text-gray-500 leading-tight">{item.description}</p>
                              </div>
                           </div>
                           {/* Dot for timeline on mobile */}
                           <div className="md:hidden w-3 h-3 bg-red-600 rounded-full mt-4"></div>
                        </div>
                     ))}
                  </div>

                  {/* Bottom Row - Reversed visually for the snake effect */}
                  {/* Note: In CSS Grid, we can just place them. The screenshot shows 2025 on left, 2011 on right. */}
                  {/* So we render standard array but in UI it maps R->L logic or just render as is */}
                  {/* Let's look at screenshot: 2025 (Left) <--- 2017 <--- 2015 <--- 2013 <--- 2011 (Right) */}
                  {/* So the flow comes from top right (2006) down to 2011 then left to 2025 */}
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative z-10">
                     {/* We need to reverse the bottom row array to match the visual L->R grid if we want 2025 on left */}
                     {/* Actually, if flow is 2011 -> 2025 (Right to Left), then 2025 is first in grid? No. */}
                     {/* Grid Col 1: 2025. Grid Col 5: 2011. */}
                     {bottomRowHistory.map((item, idx) => (
                        <div key={idx} className="flex flex-col items-center">
                            <div className="bg-white rounded-xl shadow-lg border border-red-100 p-1 w-full max-w-[200px] h-[160px] flex flex-col">
                              <div className="bg-[#8B0000] text-white text-center py-1 rounded-t-lg font-bold text-sm">
                                 {item.year}
                              </div>
                              <div className="p-4 text-center flex-grow flex flex-col justify-center items-center">
                                 <h4 className="font-bold text-xs mb-2 text-gray-900">{item.title}</h4>
                                 <p className="text-[10px] text-gray-500 leading-tight">{item.description}</p>
                              </div>
                           </div>
                           <div className="md:hidden w-3 h-3 bg-red-600 rounded-full mt-4"></div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Our Vision Section */}
      <section className="py-24 bg-white">
         <div className="container mx-auto px-6">
            <div className="text-center mb-16">
               <h2 className="text-3xl font-bold text-gray-900 inline-block border-b-4 border-red-600 pb-1">Our Vision</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
               {VISION_ITEMS.map((item, idx) => (
                  <div key={idx} className="border border-red-200 rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
                     <h3 className="text-lg font-bold text-gray-900 mb-6 text-center">{item.title}</h3>
                     <ul className="space-y-4">
                        {item.points.map((point, pIdx) => (
                           <li key={pIdx} className="flex items-start gap-3">
                              <div className="mt-1 shrink-0">
                                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                 </svg>
                              </div>
                              <span className="text-xs text-gray-600 leading-relaxed font-medium">{point}</span>
                           </li>
                        ))}
                     </ul>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Founders Section */}
      <section className="py-24 bg-white">
         <div className="container mx-auto px-6">
            <div className="text-center mb-16">
               <h2 className="text-3xl font-bold text-gray-900 inline-block border-b-4 border-red-600 pb-1">Our Founders</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
               {TEAM.map((member) => (
                  <div key={member.id} className="relative group rounded-lg overflow-hidden bg-neutral-900 h-[400px]">
                     {/* Spotlight Effect Background */}
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/20 blur-[80px] rounded-full"></div>
                     
                     <img 
                        src={member.image} 
                        alt={member.name} 
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[90%] object-cover object-top grayscale contrast-125"
                     />
                     
                     <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black via-black/80 to-transparent p-6 pt-12">
                        <h3 className="text-white font-bold text-lg">{member.name}</h3>
                        <p className="text-gray-400 text-xs uppercase tracking-wider mt-1">{member.role}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-20 bg-[#fcecec] relative overflow-hidden">
         {/* Decorative geometric patterns */}
         <div className="absolute left-0 top-0 h-full w-48 opacity-20">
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
               <Link to="/brochure" className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#8B0000] border border-[#8B0000] hover:bg-white transition-colors rounded-sm bg-transparent">
                  Download Brochure
               </Link>
               <Link to="/contact" className="px-8 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#580000] hover:bg-[#3d0000] transition-colors rounded-sm shadow-md">
                  Get a Quote
               </Link>
            </div>
         </div>
      </section>

    </div>
  );
};

export default About;