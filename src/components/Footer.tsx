import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-royal-600 to-royal-900 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">RI</span>
              </div>
              <div>
                <h3 className="text-white font-bold text-xl">Royal India</h3>
                <p className="text-xs text-gray-400">ISO 9001:2015 Certified</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              Transforming Walls, Protecting Homes. Your trusted partner for premium painting and waterproofing solutions across West Bengal.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#services" className="hover:text-white transition">Our Services</a></li>
              <li><a href="#gallery" className="hover:text-white transition">Project Gallery</a></li>
              <li><a href="#why-choose-us" className="hover:text-white transition">Why Choose Us</a></li>
              <li><a href="#contact" className="hover:text-white transition">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <a href="tel:+919748262868" className="hover:text-white transition">+91 97482 62868</a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:ayan186dey@gmail.com" className="hover:text-white transition">ayan186dey@gmail.com</a>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1" />
                <span>Salt Lake City, Kolkata - 700091</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; 2026 Royal India. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Authorized Applicator of Berger Paints India Ltd. & Dr. Fixit</p>
        </div>
      </div>
    </footer>
  );
}
