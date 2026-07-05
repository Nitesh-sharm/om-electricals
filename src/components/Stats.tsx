import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, HardHat, Camera } from 'lucide-react';

export default function Stats() {
  const stats = [
    {
      icon: <Award className="w-8 h-8" />,
      value: "25+",
      label: "Years Experience",
    },
    {
      icon: <HardHat className="w-8 h-8" />,
      value: "1K+",
      label: "Projects Completed",
    },
    {
      icon: <Camera className="w-8 h-8" />,
      value: "500+",
      label: "Security Installations",
    },
    {
      icon: <Users className="w-8 h-8" />,
      value: "100%",
      label: "Quality Guaranteed",
    }
  ];

  return (
    <section id="why-us" className="py-20 relative bg-[#0A1628] border-y border-white/10">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[50%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center justify-center p-6"
            >
              <div className="text-primary mb-4 bg-primary/10 p-4 rounded-full border border-primary/20">
                {stat.icon}
              </div>
              <div className="text-4xl md:text-5xl font-display font-bold text-white mb-2 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                {stat.value}
              </div>
              <div className="text-sm md:text-base font-medium text-gray-400 uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
