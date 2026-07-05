import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, ShieldCheck, Camera } from 'lucide-react';
// @ts-ignore
import heroBg from "../assets/generated_images/hero-bg.jpg";

export default function Hero() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/80 via-[#0A1628]/60 to-[#0A1628] z-10 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628] via-[#0A1628]/80 to-transparent z-10" />
        {heroBg ? (
          <img 
            src={heroBg} 
            alt="Mumbai Electrical Infrastructure at Night" 
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-[#0A1628]" />
        )}
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 w-fit">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium tracking-wider text-white uppercase">Mumbai's Trusted Electrical & Security Specialists</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] text-white">
              Powering <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Mumbai</span> With Trust & Precision.
            </h1>

            <p className="text-lg md:text-xl text-gray-300 max-w-2xl font-sans leading-relaxed">
              Professional electrical installation, wiring contracts, and CCTV security solutions across Mumbai.
              25+ years of expertise — from residential wiring to large-scale commercial and industrial projects.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <button 
                onClick={() => scrollTo('contact')}
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-accent text-background font-bold text-lg rounded-md overflow-hidden transition-all hover:scale-[1.02]"
              >
                <span className="relative z-10">Get a Free Quote</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              </button>
              
              <button 
                onClick={() => scrollTo('services')}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-white/30 text-white font-bold text-lg rounded-md hover:bg-white/10 hover:border-white transition-all"
              >
                Our Services
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-16 pt-8 border-t border-white/10"
          >
            <div className="flex items-start gap-3">
              <div className="p-2 bg-primary/20 rounded-md text-primary mt-1">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white font-bold mb-1">Licensed</h4>
                <p className="text-sm text-gray-400">Certified Experts</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-primary/20 rounded-md text-primary mt-1">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white font-bold mb-1">CCTV & Security</h4>
                <p className="text-sm text-gray-400">Professional Setup</p>
              </div>
            </div>
            <div className="flex items-start gap-3 col-span-2 md:col-span-1">
              <div className="p-2 bg-primary/20 rounded-md text-primary mt-1">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-white font-bold mb-1">All Work</h4>
                <p className="text-sm text-gray-400">Residential & Commercial</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
