import React from 'react';
import { MapPin, Phone, ArrowUpRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="flex flex-col font-sans bg-[#F5F5F5] min-h-screen pb-20">
      
      <div className="container mx-auto px-6 py-12">
        {/* Page Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-500 mb-12">Contact Us/ get a qoute</h1>

        <div className="flex flex-col lg:flex-row relative mb-32">
          
          {/* Contact Form Card */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 z-10 lg:w-[45%] lg:mr-[-50px]">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Send us a Message</h2>
              <p className="text-gray-400 text-xs">Fill out the form below and we'll get back to you shortly.</p>
            </div>

            <form className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2 ml-1">Full Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-red-800 focus:outline-none focus:ring-1 focus:ring-red-800 transition-colors text-sm placeholder-gray-300 shadow-sm" 
                  placeholder="John Smith" 
                />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2 ml-1">Email Address</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-red-800 focus:outline-none focus:ring-1 focus:ring-red-800 transition-colors text-sm placeholder-gray-300 shadow-sm" 
                  placeholder="john@example.com" 
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2 ml-1">Phone Number</label>
                <input 
                  type="tel" 
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-red-800 focus:outline-none focus:ring-1 focus:ring-red-800 transition-colors text-sm placeholder-gray-300 shadow-sm" 
                  placeholder="+20 000 000 000" 
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2 ml-1">Company<span className="text-gray-400 font-normal text-[10px] ml-1">(Optional)</span></label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-red-800 focus:outline-none focus:ring-1 focus:ring-red-800 transition-colors text-sm placeholder-gray-300 shadow-sm" 
                  placeholder="Your Company" 
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-2 ml-1">Message</label>
                <textarea 
                  rows={4} 
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:border-red-800 focus:outline-none focus:ring-1 focus:ring-red-800 transition-colors text-sm placeholder-gray-300 shadow-sm resize-none" 
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#580000] text-white font-bold text-sm py-4 rounded-xl hover:bg-[#3d0000] transition-colors shadow-lg mt-4"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Map Section */}
          <div className="lg:w-[55%] relative mt-12 lg:mt-0 flex items-center">
            {/* Dark Red Background Shape */}
            <div className="absolute right-0 top-0 bottom-0 w-[90%] h-full bg-[#580000] rounded-l-[3rem] lg:rounded-l-[5rem] hidden lg:block"></div>
            
            {/* Map Container */}
            <div className="relative w-full h-[600px] lg:pl-12 lg:py-12 pr-0">
               <div className="w-full h-full bg-white p-2 rounded-2xl shadow-2xl overflow-hidden relative grayscale">
                 <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3453.163777708573!2d31.328325615114757!3d30.060803981876403!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583e7a0a64c487%3A0x6b49312521122617!2sCairo%2C%20Cairo%20Governorate%2C%20Egypt!5e0!3m2!1sen!2sus!4v1647432423452!5m2!1sen!2sus" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy"
                    title="Google Map"
                    className="rounded-xl"
                  ></iframe>
                  {/* Custom Pin Overlay (Mock visual) */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#580000]">
                    <MapPin size={48} fill="#580000" stroke="white" strokeWidth={1} />
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Branches Section */}
        <div className="flex flex-col items-center">
           <div className="text-center mb-16 relative">
             <h2 className="text-3xl font-bold text-gray-900 mb-2 pb-1 border-b-4 border-[#8B0000] inline-block">Our Branches</h2>
             <p className="text-gray-500 text-sm mt-4">Visit us at any of our branches.</p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
              
              {/* Egypt Branch */}
              <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col items-center text-center relative border border-gray-100 hover:shadow-lg transition-all">
                 <img src="https://flagcdn.com/w160/eg.png" alt="Egypt" className="w-12 h-8 object-cover rounded-sm shadow-sm mb-4" />
                 <h3 className="text-xl font-bold text-gray-800 mb-4">Egypt</h3>
                 
                 <span className="bg-[#ffeaea] text-[#8B0000] text-[10px] font-bold px-3 py-1 rounded-full mb-6">Main Office</span>
                 
                 <div className="space-y-4 w-full text-left">
                    <div className="flex items-start gap-3">
                       <div className="w-8 h-8 rounded-full bg-[#fff0f0] flex items-center justify-center shrink-0 text-[#8B0000]">
                          <MapPin size={14} />
                       </div>
                       <p className="text-xs text-gray-500 leading-relaxed">
                          Industrial Zone - Katameya East, Industrial Area, New Cairo 3, Cairo Governorate, 11511
                       </p>
                    </div>
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded-full bg-[#fff0f0] flex items-center justify-center shrink-0 text-[#8B0000]">
                          <Phone size={14} />
                       </div>
                       <p className="text-xs text-gray-500 font-medium">011 111 659 55 , (+20) 2 257 345 89</p>
                    </div>
                 </div>

                 <div className="mt-8 w-full text-left">
                    <a href="#" className="inline-flex items-center gap-1 text-[10px] font-bold text-[#8B0000] hover:underline uppercase tracking-wider">
                       View Location <ArrowUpRight size={10} />
                    </a>
                 </div>
              </div>

              {/* Riyadh Branch */}
              <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col items-center text-center relative border border-gray-100 hover:shadow-lg transition-all">
                 <img src="https://flagcdn.com/w160/sa.png" alt="Saudi Arabia" className="w-12 h-8 object-cover rounded-sm shadow-sm mb-4" />
                 <h3 className="text-xl font-bold text-gray-800 mb-8">Riyadh KSA</h3>
                 
                 <div className="space-y-4 w-full text-left">
                    <div className="flex items-start gap-3">
                       <div className="w-8 h-8 rounded-full bg-[#fff0f0] flex items-center justify-center shrink-0 text-[#8B0000]">
                          <MapPin size={14} />
                       </div>
                       <p className="text-xs text-gray-500 leading-relaxed">
                          Industrial Area, Al-Musfat neighborhood, 80 1197
                       </p>
                    </div>
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded-full bg-[#fff0f0] flex items-center justify-center shrink-0 text-[#8B0000]">
                          <Phone size={14} />
                       </div>
                       <p className="text-xs text-gray-500 font-medium">+966 569 159 846</p>
                    </div>
                 </div>

                 <div className="mt-auto w-full text-left pt-8">
                    <a href="#" className="inline-flex items-center gap-1 text-[10px] font-bold text-[#8B0000] hover:underline uppercase tracking-wider">
                       View Location <ArrowUpRight size={10} />
                    </a>
                 </div>
              </div>

              {/* China Branch */}
              <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col items-center text-center relative border border-gray-100 hover:shadow-lg transition-all">
                 <img src="https://flagcdn.com/w160/cn.png" alt="China" className="w-12 h-8 object-cover rounded-sm shadow-sm mb-4" />
                 <h3 className="text-xl font-bold text-gray-800 mb-8">China</h3>
                 
                 <div className="space-y-4 w-full text-left">
                    <div className="flex items-start gap-3">
                       <div className="w-8 h-8 rounded-full bg-[#fff0f0] flex items-center justify-center shrink-0 text-[#8B0000]">
                          <MapPin size={14} />
                       </div>
                       <p className="text-xs text-gray-500 leading-relaxed">
                          Guangzhou Huarui Building Model Address: 2nd Floor, No.17, Jinlong Road, Qioshan Village ...
                       </p>
                    </div>
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded-full bg-[#fff0f0] flex items-center justify-center shrink-0 text-[#8B0000]">
                          <Phone size={14} />
                       </div>
                       <p className="text-xs text-gray-500 font-medium">+86 158 020 134 74</p>
                    </div>
                 </div>

                 <div className="mt-auto w-full text-left pt-8">
                    <a href="#" className="inline-flex items-center gap-1 text-[10px] font-bold text-[#8B0000] hover:underline uppercase tracking-wider">
                       View Location <ArrowUpRight size={10} />
                    </a>
                 </div>
              </div>

           </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;
