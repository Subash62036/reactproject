import { Phone, Mail } from 'lucide-react';

interface HeaderProps {
  onPageChange?: (page: string) => void;
}

export default function Header({ onPageChange }: HeaderProps) {
  const handleNavClick = (page: string) => {
    if (onPageChange) {
      onPageChange(page);
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <button onClick={() => handleNavClick('home')} className="flex items-center space-x-3 hover:opacity-80 transition">
            <div className="w-12 h-12 bg-gradient-to-br from-royal-600 to-royal-900 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">RI</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-royal-600">Royal India</h1>
              <p className="text-xs text-muted">ISO 9001:2015 Certified</p>
            </div>
          </button>

          <nav className="hidden lg:flex items-center space-x-8">
            <button onClick={() => handleNavClick('home')} className="text-charcoal hover:text-royal-600 transition font-medium">Home</button>
            <button onClick={() => handleNavClick('services')} className="text-charcoal hover:text-royal-600 transition font-medium">Services</button>
            <button onClick={() => handleNavClick('portfolio')} className="text-charcoal hover:text-royal-600 transition font-medium">Portfolio</button>
            <button onClick={() => handleNavClick('about')} className="text-charcoal hover:text-royal-600 transition font-medium">About</button>
          </nav>

          <div className="hidden md:flex items-center space-x-6">
            <a href="tel:+919748262868" className="flex items-center space-x-2 text-charcoal hover:text-royal-600 transition">
              <Phone className="w-4 h-4" />
              <span className="font-medium">+91 97482 62868</span>
            </a>
            <a href="mailto:ayan186dey@gmail.com" className="flex items-center space-x-2 text-charcoal hover:text-royal-600 transition">
              <Mail className="w-4 h-4" />
              <span className="font-medium">Contact</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
