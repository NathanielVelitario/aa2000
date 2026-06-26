import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, Phone, MapPin, MessageCircle, Facebook, Instagram, Video } from 'lucide-react';
import { FOOTER_QUICK_LINKS } from '../constants';

const Footer = () => {
  return (
    <footer className="bg-aa-navy border-t border-aa-navy/50 pt-16 pb-8 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Column 1: Brand & Socials */}
          <div className="col-span-1 md:col-span-1 space-y-4">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="h-8 w-8 text-aa-blue" />
              <span className="text-xl font-black tracking-tight text-white">AA2000</span>
            </div>
            <p className="text-aa-slate text-sm leading-relaxed">
              Leading provider of CCTV, Fire Alarm, and Burglar Alarm systems.
              Securing your future with advanced technology solutions.
            </p>
            
            {/* Branded Social Icons */}
            <div className="flex space-x-4 pt-2">
              <a 
                href="https://facebook.com/aa2000security" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-aa-slate hover:text-[#1877F2] transition-colors duration-200" 
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="https://instagram.com/aa2000security" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-aa-slate hover:text-[#ee2a7b] transition-colors duration-200" 
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="https://tiktok.com/@aa2000security" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-aa-slate hover:text-[#00f2fe] transition-colors duration-200" 
                aria-label="TikTok"
              >
                <Video className="h-5 w-5" />
              </a>
              <a 
                href="mailto:sales@aa2000.com.ph" 
                className="text-aa-slate hover:text-red-500 transition-colors duration-200" 
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-extrabold text-base mb-4 tracking-tight">Quick Links</h3>
            <ul className="space-y-2.5">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-aa-slate hover:text-aa-cyan text-sm transition-colors font-medium">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Solutions */}
          <div>
            <h3 className="text-white font-extrabold text-base mb-4 tracking-tight">Solutions</h3>
            <ul className="space-y-2.5">
              <li className="text-aa-slate text-sm font-medium">CCTV Surveillance</li>
              <li className="text-aa-slate text-sm font-medium">Fire Detection (FDAS)</li>
              <li className="text-aa-slate text-sm font-medium">Burglar Alarm Systems</li>
              <li className="text-aa-slate text-sm font-medium">Access Control & Biometrics</li>
            </ul>
          </div>

          {/* Column 4: Contact info */}
          <div>
            <h3 className="text-white font-extrabold text-base mb-4 tracking-tight">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-aa-blue shrink-0 mt-0.5" />
                <span className="text-aa-slate text-sm leading-relaxed">
                  Unit 2C Norkis Building II, Cor Calbayog St, Mandaluyong City, 1550
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-aa-blue shrink-0" />
                <span className="text-aa-slate text-sm font-medium">+63 2 8531 2345</span>
              </li>
              <li className="flex items-center space-x-3">
                <MessageCircle className="h-5 w-5 text-aa-blue shrink-0" />
                <span className="text-aa-slate text-sm font-medium">Viber: +63 917 123 4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-aa-blue shrink-0" />
                <span className="text-aa-slate text-sm font-medium break-all">sales@aa2000.com.ph</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-aa-slate text-xs font-semibold uppercase tracking-wider">
            &copy; {new Date().getFullYear()} AA2000 Security and Technology Solutions Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
