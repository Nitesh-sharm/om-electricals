import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';

export default function LocationMap() {
  const officeAddress = '370/39, Laxmi Nagar, Kali Mat Mandir Road (Link Road), Goregaon (W), Mumbai - 90';
  const mapsQuery = encodeURIComponent('Laxmi Nagar Goregaon West Mumbai');
  const embedUrl = `https://maps.google.com/maps?q=${mapsQuery}&output=embed&z=15`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(officeAddress)}`;

  return (
    <section id="location" className="py-24 bg-card/50 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="container mx-auto px-4 md:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <div className="inline-block mb-4 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
            <span className="text-primary text-sm font-bold tracking-widest uppercase">Find Us</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Visit Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Office</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Walk in or call ahead — we are always ready to help with your electrical and security needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 rounded-2xl overflow-hidden border border-white/10 shadow-2xl min-h-[380px]"
          >
            <iframe
              title="Om Electricals Office Location"
              src={embedUrl}
              width="100%"
              height="100%"
              style={{ minHeight: '380px', border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col gap-6"
          >
            <div className="bg-card border border-white/10 rounded-2xl p-8 flex-1 flex flex-col gap-6">
              <h3 className="text-xl font-display font-bold text-white">Office Details</h3>

              <div className="flex items-start gap-4">
                <div className="bg-primary/20 p-3 rounded-lg text-primary shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium uppercase tracking-wider mb-1">Address</p>
                  <p className="text-white text-sm leading-relaxed">
                    370/39, Laxmi Nagar,<br />
                    Kali Mat Mandir Road (Link Road),<br />
                    Goregaon (W), Mumbai - 90
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/20 p-3 rounded-lg text-primary shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium uppercase tracking-wider mb-1">Phone</p>
                  <a href="tel:9004295527" className="block text-white font-bold hover:text-primary transition-colors">9004295527</a>
                  <a href="tel:9820930552" className="block text-white font-bold hover:text-primary transition-colors">9820930552</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/20 p-3 rounded-lg text-primary shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium uppercase tracking-wider mb-1">Email</p>
                  <a
                    href="mailto:ompowerandautomation@gmail.com"
                    className="text-white text-sm hover:text-primary transition-colors break-all"
                  >
                    ompowerandautomation@gmail.com
                  </a>
                </div>
              </div>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-auto flex items-center justify-center gap-2 w-full border-2 border-primary text-primary hover:bg-primary hover:text-background font-bold py-3 rounded-xl transition-all duration-300"
              >
                <ExternalLink className="w-4 h-4" />
                Get Directions
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
