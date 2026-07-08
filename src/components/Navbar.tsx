import React, { useState, useEffect } from 'react';
import { Menu, X, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const scrollTo = (id: string) => {

    setIsMobileMenuOpen(false);
  
    setTimeout(() => {
  
      const element = document.getElementById(id);
  
      if (element) {
  
        const navbarHeight = 90;
  
        const elementPosition =
          element.getBoundingClientRect().top +
          window.scrollY;
  
        window.scrollTo({
          top: elementPosition - navbarHeight,
          behavior: "smooth",
        });
  
      }
  
    }, 300);
  
  };
  // const scrollTo = (id: string) => {
  //   setIsMobileMenuOpen(false);
  //   const element = document.getElementById(id);
  //   if (element) {
  //     element.scrollIntoView({ behavior: 'smooth' });
  //   }
  // };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About Us', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Why Us', id: 'why-us' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => scrollTo('home')}
          >
            <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-[#F5A623] to-[#E07B00] shadow-[0_0_15px_rgba(245,166,35,0.4)] group-hover:shadow-[0_0_20px_rgba(245,166,35,0.6)] transition-all duration-300">
              <span className="text-2xl md:text-3xl text-background font-bold leading-none mt-[-2px]">
                ॐ
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-display font-bold text-white tracking-wide">
                OM ELECTRICALS
              </span>
              <span className="text-[10px] md:text-xs text-primary font-medium tracking-wider uppercase hidden sm:block">
                Electrical & Security Specialists
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-sm font-medium text-gray-300 hover:text-primary transition-colors uppercase tracking-wider relative group"
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a 
              href="tel:9004295527"
              className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90 text-background px-5 py-2.5 rounded-full font-bold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call Now</span>
            </a>
            
            <button 
              className="md:hidden text-white p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-card/95 backdrop-blur-lg border-b border-border overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="text-lg font-medium text-left text-white hover:text-primary transition-colors py-2 border-b border-border/50 uppercase tracking-wide"
                >
                  {link.name}
                </button>
              ))}
              <a 
                href="tel:9004295527"
                className="flex items-center justify-center gap-2 bg-primary text-background px-6 py-3 rounded-md font-bold mt-4"
              >
                <PhoneCall className="w-5 h-5" />
                <span>9004295527</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
