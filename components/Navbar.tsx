import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm font-sans">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
             <div className="relative">
                 {/* Stylized Logo Icon */}
                 <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 30L20 10L30 30" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M5 30H35" stroke="#111" strokeWidth="2" strokeLinecap="round"/>
                 </svg>
             </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold leading-none tracking-tight text-neutral-900">MASS</span>
              <span className="text-[10px] tracking-[0.2em] text-neutral-500 font-bold uppercase">GROUP</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-semibold transition-colors duration-200 ${
                  isActive(link.path) ? 'text-red-600' : 'text-gray-700 hover:text-black'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link to="/brochure" className="px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#8B0000] border border-[#8B0000] hover:bg-red-50 transition-colors rounded-sm">
              Download Brochure
            </Link>
            <Link to="/contact" className="px-6 py-2 text-xs font-bold uppercase tracking-wider text-white bg-[#580000] hover:bg-[#3d0000] transition-colors rounded-sm shadow-sm">
              Get a Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-gray-600 hover:text-black"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-lg py-4 px-6 flex flex-col gap-4 animate-in slide-in-from-top-2 duration-200">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`text-lg font-medium ${
                  isActive(link.path) ? 'text-red-600' : 'text-gray-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-gray-100">
              <Link to="/brochure" onClick={() => setIsOpen(false)} className="flex items-center justify-center gap-2 w-full py-3 text-sm font-bold uppercase border border-red-800 text-red-800 rounded-sm">
                 Download Brochure
              </Link>
              <Link to="/contact" onClick={() => setIsOpen(false)} className="w-full py-3 text-sm font-bold uppercase text-center text-white bg-[#580000] rounded-sm">
                Get a Quote
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;