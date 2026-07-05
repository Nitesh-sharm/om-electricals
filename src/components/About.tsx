import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Zap, ShieldCheck, Wrench, Users, Phone, Award, Camera } from 'lucide-react';

const statCards = [
  { icon: Award, label: 'Years Experience', value: '25+', color: 'text-yellow-400', bg: 'bg-yellow-400/15' },
  { icon: Zap, label: 'Completed Projects', value: '1K+', color: 'text-primary', bg: 'bg-primary/15' },
  { icon: Camera, label: 'Security Installs', value: '500+', color: 'text-accent', bg: 'bg-accent/15' },
  { icon: ShieldCheck, label: 'Safety Record', value: '100%', color: 'text-green-400', bg: 'bg-green-400/15' },
];

export default function About() {
  const points = [
    "25+ years of electrical & security expertise",
    "Deeply rooted in the Mumbai community",
    "Uncompromising on safety standards",
    "Transparent pricing with no hidden costs",
  ];

  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative noise/texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
           style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — Professional visual panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Main card */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-card p-8">
              {/* Top glow */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/20 rounded-full filter blur-[60px] pointer-events-none" />
              <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-accent/10 rounded-full filter blur-[60px] pointer-events-none" />

              {/* Heading inside card */}
              <div className="relative z-10 mb-8">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-primary/20 p-2 rounded-lg">
                    <Wrench className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-primary font-bold uppercase tracking-widest text-sm">At a Glance</span>
                </div>
                <h3 className="text-2xl font-display font-bold text-white">Our Work, By the Numbers</h3>
              </div>

              {/* Stat grid */}
              <div className="relative z-10 grid grid-cols-2 gap-4 mb-8">
                {statCards.map(({ icon: Icon, label, value, color, bg }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                    className="bg-background/60 border border-white/10 rounded-xl p-5 flex flex-col gap-3 cursor-default"
                  >
                    <div className={`${bg} p-2 rounded-lg w-fit`}>
                      <Icon className={`w-5 h-5 ${color}`} />
                    </div>
                    <div className={`text-3xl font-display font-bold ${color}`}>{value}</div>
                    <div className="text-gray-400 text-sm font-medium">{label}</div>
                  </motion.div>
                ))}
              </div>

              {/* CTA strip */}
              <motion.a
                href="tel:9004295527"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative z-10 flex items-center justify-between gap-3 bg-gradient-to-r from-primary/20 to-accent/10 border border-primary/30 rounded-xl px-6 py-4 group transition-all hover:border-primary/60"
              >
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mb-0.5">Call Us Now</p>
                  <p className="text-white font-bold text-lg group-hover:text-primary transition-colors">9004295527</p>
                </div>
                <div className="bg-primary/20 p-3 rounded-lg group-hover:bg-primary/40 transition-colors">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
              </motion.a>
            </div>

            {/* Floating geometric accents */}
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-secondary rounded-full mix-blend-screen filter blur-[70px] opacity-50 pointer-events-none" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary rounded-full mix-blend-screen filter blur-[80px] opacity-30 pointer-events-none" />
          </motion.div>

          {/* Right — Story text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="inline-block mb-4 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
              <span className="text-primary text-sm font-bold tracking-widest uppercase">Our Story</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
              A Legacy of Power, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Built on Trust.</span>
            </h2>

            <p className="text-gray-300 text-lg mb-6 leading-relaxed font-sans">
              Om Electricals, led by Om Prakash Pal, has been the trusted force keeping Mumbai's homes, offices, and businesses powered and protected. What started as a focused local electrical service has grown into a complete electrical and security solutions provider.
            </p>

            <p className="text-gray-300 text-lg mb-8 leading-relaxed font-sans">
              From complex wiring contracts to professional CCTV and security system installations, we combine 25+ years of hands-on experience with modern technical standards and an unwavering commitment to safety.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {points.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <span className="text-gray-200 font-medium">{point}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
