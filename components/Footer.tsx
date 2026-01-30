import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-12 border-t border-neutral-900">
      <div className="container mx-auto px-6">
        
        {/* Main Footer Area */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-12">
          
          {/* Brand/Logo Section (Left) */}
          <div className="mb-8 md:mb-0 max-w-sm">
            <div className="flex items-center gap-3 mb-6">
               <div className="relative">
                 {/* Stylized Logo Icon in White/Red */}
                 <svg width="50" height="50" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 30L20 10L30 30" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M5 30H35" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
                 </svg>
               </div>
               <div className="flex flex-col">
                  <span className="text-2xl font-bold leading-none tracking-tight">MASS</span>
                  <span className="text-[10px] tracking-[0.3em] text-neutral-400 font-bold uppercase">GROUP</span>
               </div>
            </div>
          </div>

          {/* Contact Info (Right/Center) */}
          <div className="flex flex-col items-start md:items-end gap-4 text-sm text-gray-400">
             <div className="flex items-center gap-2">
                <MapPin size={16} className="text-white" />
                <span>345 Faulkner Drive, Suite 4 - Charlottesville, CA, 12345</span>
             </div>
             <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2">
                   <Phone size={16} className="text-white" />
                   <span>(+20) 11 1116591</span>
                </div>
                <div className="flex items-center gap-2">
                   <span className="text-white font-bold">G+</span>
                   <span>info@massgroupmodels.com</span>
                </div>
             </div>
             
             {/* Social Media Icons */}
             <div className="flex items-center gap-4 mt-4">
                <span className="text-xs text-gray-500 uppercase tracking-widest">Social Media</span>
                <a href="#" className="text-white hover:text-red-500 transition-colors"><Facebook size={18} fill="currentColor" className="bg-transparent" /></a>
                <a href="#" className="text-white hover:text-red-500 transition-colors"><Twitter size={18} fill="currentColor" /></a>
                <a href="#" className="text-white hover:text-red-500 transition-colors"><Linkedin size={18} fill="currentColor" /></a>
                <a href="#" className="text-white hover:text-red-500 transition-colors"><Youtube size={18} /></a>
                <a href="#" className="text-white hover:text-red-500 transition-colors"><Instagram size={18} /></a>
             </div>
          </div>
        </div>

        {/* Separator */}
        <div className="w-full h-px bg-neutral-800 mb-8"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-500 uppercase tracking-widest font-semibold">
          <div className="flex gap-8 mb-4 md:mb-0">
             <Link to="/" className="hover:text-white transition-colors">Home</Link>
             <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
             <Link to="/portfolio" className="hover:text-white transition-colors">Portfolio</Link>
             <Link to="/blog" className="hover:text-white transition-colors">Blog</Link>
             <Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link>
          </div>
          <div>
            Copyright &copy; 2018 &bull; Lift Media Inc.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;