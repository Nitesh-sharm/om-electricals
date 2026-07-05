import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';

// ── Constants ────────────────────────────────────────────────────────────────
const WA_NUMBER  = '919004295527';
const WA_MESSAGE = encodeURIComponent(
  'Hi OM Electricals, I want to discuss my requirements regarding electrical and security solutions. Please provide more information.'
);
const EMAIL_ADDRESS = 'ompowerandautomation@gmail.com';
const EMAIL_SUBJECT = encodeURIComponent('Inquiry Regarding Electrical & Security Solutions');
const EMAIL_BODY    = encodeURIComponent(
  'Hello OM Electricals,\n\nI would like to discuss my requirements regarding your electrical and security solutions.\n\nPlease provide more information.\n\nThank you.'
);

const WA_URL    = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;
const EMAIL_URL = `mailto:${EMAIL_ADDRESS}?subject=${EMAIL_SUBJECT}&body=${EMAIL_BODY}`;

// ── Component ────────────────────────────────────────────────────────────────
export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[60%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">

        {/* ── Heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-block mb-4 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
            <span className="text-primary text-sm font-bold tracking-widest uppercase">Get in Touch</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Ready to Fix Your <span className="text-primary">Electrical Issues?</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Contact Om Prakash Pal and our team for reliable electrical and security solutions across Mumbai.
            Choose your preferred way to reach us.
          </p>
        </motion.div>

        {/* ── Action Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">

          {/* WhatsApp Card */}
          <motion.a
            href={WA_URL}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            whileHover={{ y: -6, transition: { duration: 0.25 } }}
            className="group relative flex flex-col items-center text-center p-10 bg-card border border-white/10 rounded-2xl overflow-hidden hover:border-[#25D366]/40 transition-colors duration-300 cursor-pointer"
          >
            {/* Background glow on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#25D366]/0 to-[#25D366]/0 group-hover:from-[#25D366]/8 group-hover:to-transparent transition-all duration-500 pointer-events-none" />
            <div className="absolute -top-16 -right-16 w-40 h-40 bg-[#25D366]/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* Icon */}
            <div className="relative z-10 mb-6 w-20 h-20 rounded-2xl bg-[#25D366]/15 border border-[#25D366]/30 flex items-center justify-center group-hover:bg-[#25D366]/25 group-hover:border-[#25D366]/50 transition-all duration-300">
              <MessageCircle className="w-10 h-10 text-[#25D366]" />
            </div>

            <h3 className="relative z-10 text-2xl font-display font-bold text-white mb-3">
              Chat on WhatsApp
            </h3>
            <p className="relative z-10 text-gray-400 text-sm leading-relaxed mb-8 max-w-xs">
              Message us directly on WhatsApp. Your inquiry details will be pre-filled — just hit send.
            </p>

            <div className="relative z-10 inline-flex items-center gap-2 px-7 py-3.5 bg-[#25D366] group-hover:bg-[#20bd5a] text-white font-bold rounded-xl transition-colors duration-300 shadow-lg shadow-[#25D366]/20">
              <MessageCircle className="w-5 h-5" />
              Open WhatsApp
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>

            <p className="relative z-10 mt-4 text-xs text-gray-600 font-mono">+91 9004295527</p>
          </motion.a>

          {/* Email Card */}
          <motion.a
            href={EMAIL_URL}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.12 }}
            whileHover={{ y: -6, transition: { duration: 0.25 } }}
            className="group relative flex flex-col items-center text-center p-10 bg-card border border-white/10 rounded-2xl overflow-hidden hover:border-primary/40 transition-colors duration-300 cursor-pointer"
          >
            {/* Background glow on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/8 group-hover:to-transparent transition-all duration-500 pointer-events-none" />
            <div className="absolute -top-16 -right-16 w-40 h-40 bg-primary/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* Icon */}
            <div className="relative z-10 mb-6 w-20 h-20 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center group-hover:bg-primary/25 group-hover:border-primary/50 transition-all duration-300">
              <Mail className="w-10 h-10 text-primary" />
            </div>

            <h3 className="relative z-10 text-2xl font-display font-bold text-white mb-3">
              Send an Email
            </h3>
            <p className="relative z-10 text-gray-400 text-sm leading-relaxed mb-8 max-w-xs">
              Prefer email? Your message subject and body are pre-filled — just review and send.
            </p>

            <div className="relative z-10 inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-primary to-accent group-hover:opacity-90 text-background font-bold rounded-xl transition-opacity duration-300 shadow-lg shadow-primary/20">
              <Mail className="w-5 h-5" />
              Open Email
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>

            <p className="relative z-10 mt-4 text-xs text-gray-600 font-mono break-all">
              ompowerandautomation@gmail.com
            </p>
          </motion.a>
        </div>

        {/* ── Info Strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {[
            {
              icon: Phone,
              label: 'Call Us',
              lines: ['9004295527', '9820930552'],
              href: ['tel:9004295527', 'tel:9820930552'],
            },
            {
              icon: Mail,
              label: 'Email',
              lines: ['ompowerandautomation@gmail.com'],
              href: ['mailto:ompowerandautomation@gmail.com'],
            },
            {
              icon: MapPin,
              label: 'Office',
              lines: ['370/39, Laxmi Nagar,', 'Goregaon (W), Mumbai - 90'],
              href: [null, null],
            },
          ].map(({ icon: Icon, label, lines, href }) => (
            <div
              key={label}
              className="flex items-start gap-4 bg-card/50 border border-white/8 rounded-xl px-5 py-4"
            >
              <div className="bg-primary/15 p-2.5 rounded-lg text-primary shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-medium mb-1">{label}</p>
                {lines.map((line, i) =>
                  href[i] ? (
                    <a key={i} href={href[i]!} className="block text-sm text-white hover:text-primary transition-colors break-all">
                      {line}
                    </a>
                  ) : (
                    <p key={i} className="text-sm text-gray-300">{line}</p>
                  )
                )}
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
