import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Mail, Phone, MapPin, Award, Users, Target, Lightbulb, Heart, TrendingUp, CheckCircle, Building2, Package, Wrench, Shield, Clock, DollarSign, Briefcase, MapPinned } from 'lucide-react';

// Navigation Component
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Clients', href: '#clients' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav className={`border-solid border-1 border-black fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-gray-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">ET</span>
            </div>
            <div>
              <h1 className="text-white font-bold text-xl">Eagle Traders</h1>
              <p className="text-blue-400 text-xs">Since 2015</p>
            </div>
          </div>

          <div className="hidden md:flex space-x-8">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="text-gray-300 hover:text-blue-400 transition-colors duration-200 font-medium">
                {link.name}
              </a>
            ))}
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-gray-800 border-t border-gray-700">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="block px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-blue-400 transition-colors">
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};
export default Navigation;