import React from 'react';
import { motion } from 'framer-motion';
import { 
  Camera,
  Lightbulb, 
  Factory, 
  Home, 
  Building2, 
  Cpu, 
  ToggleRight, 
  Shield,
  Zap 
} from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Camera className="w-8 h-8" />,
      title: "CCTV Installation",
      description: "Professional security camera installation for homes, offices, and commercial premises. Full HD and IP camera systems with remote monitoring."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Security Systems",
      description: "Complete security solution design and installation — surveillance systems, access control, and integrated electrical security setups."
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: "Residential Wiring",
      description: "Complete home electrical solutions, from new construction wiring to renovations and modern switchboard upgrades."
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Commercial Wiring",
      description: "Reliable power infrastructure for offices, retail stores, and commercial complexes designed for heavy loads."
    },
    {
      icon: <Factory className="w-8 h-8" />,
      title: "Industrial Wiring",
      description: "High-capacity electrical contracting for factories and industrial setups with rigorous safety compliance."
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "Panel Board Work",
      description: "Custom design, installation, and maintenance of main electrical panel boards and distribution boxes."
    },
    {
      icon: <ToggleRight className="w-8 h-8" />,
      title: "Switchboard Installation",
      description: "Modern switchboard mounting, socket replacements, and custom switch layouts for maximum convenience."
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Electrical Maintenance",
      description: "Preventative checks, fault finding, and routine maintenance contracts for uninterrupted power supply."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Power Automation",
      description: "Advanced automation solutions for power control, energy efficiency, and intelligent load management."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="services" className="py-24 bg-card relative">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block mb-4 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
            <span className="text-primary text-sm font-bold tracking-widest uppercase">What We Do</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Electrical & <span className="text-primary">Security Solutions</span>
          </h2>
          <p className="text-gray-400 text-lg">
            From CCTV and security system installations to large-scale industrial wiring contracts — we bring precision, safety, and 25+ years of experience to every project.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="bg-background border border-white/5 p-8 rounded-xl hover:border-primary/50 transition-all duration-300 group hover:-translate-y-1 hover:shadow-[0_10px_30px_-10px_rgba(245,166,35,0.15)] relative overflow-hidden"
            >
              {/* Hover gradient effect */}
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all duration-500" />
              
              <div className="w-14 h-14 bg-card border border-white/10 flex items-center justify-center rounded-lg text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-background transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-display">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed font-sans text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
