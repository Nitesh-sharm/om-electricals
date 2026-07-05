import React from 'react';

export default function Footer() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#050B14] border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-[#F5A623] to-[#E07B00]">
                <span className="text-2xl text-background font-bold leading-none mt-[-2px]">
                  ॐ
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-display font-bold text-white tracking-wide">
                  OM ELECTRICALS
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-6">
              Professional electrical installation, wiring contracts, and CCTV security solutions across Mumbai. Trusted by homes and businesses for over 25 years.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3">
              <li><button onClick={() => scrollTo('home')} className="text-gray-400 hover:text-primary transition-colors text-sm">Home</button></li>
              <li><button onClick={() => scrollTo('about')} className="text-gray-400 hover:text-primary transition-colors text-sm">About Us</button></li>
              <li><button onClick={() => scrollTo('services')} className="text-gray-400 hover:text-primary transition-colors text-sm">Services</button></li>
              <li><button onClick={() => scrollTo('why-us')} className="text-gray-400 hover:text-primary transition-colors text-sm">Why Choose Us</button></li>
              <li><button onClick={() => scrollTo('contact')} className="text-gray-400 hover:text-primary transition-colors text-sm">Contact</button></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
            <ul className="space-y-3">
              <li><a href="tel:9004295527" className="text-gray-400 hover:text-primary transition-colors text-sm">9004295527</a></li>
              <li><a href="tel:9820930552" className="text-gray-400 hover:text-primary transition-colors text-sm">9820930552</a></li>
              <li><a href="mailto:ompowerandautomation@gmail.com" className="text-gray-400 hover:text-primary transition-colors text-sm break-all">ompowerandautomation@gmail.com</a></li>
              <li className="text-gray-400 text-sm leading-relaxed">370/39, Laxmi Nagar,<br />Goregaon (W), Mumbai - 90</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Om Electricals. All Rights Reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Owned by <span className="text-gray-400">Om Prakash Pal</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
