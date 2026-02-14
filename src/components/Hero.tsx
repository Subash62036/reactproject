import { ArrowRight, Phone } from 'lucide-react';

interface HeroProps {
  onExploreClick?: (page: string) => void;
}

export default function Hero({ onExploreClick }: HeroProps) {
  const handleExplore = () => {
    if (onExploreClick) {
      onExploreClick('services');
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-royal-900 via-royal-800 to-royal-700 text-white py-24 lg:py-32">
      <div className="absolute inset-0 bg-black opacity-10"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-block bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <p className="text-sm font-medium">Authorized Applicator of Berger Paints & Dr. Fixit</p>
          </div>

          <h2 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Transforming Walls,<br />Protecting Homes
          </h2>

          <p className="text-xl text-royal-100 mb-8 leading-relaxed max-w-2xl">
            Premium painting and advanced damp proofing solutions across Kolkata & West Bengal.
            ISO 9001:2015 certified company delivering excellence since years.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:+919748262868"
              className="inline-flex items-center justify-center bg-gold text-charcoal px-8 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition shadow-xl"
            >
              <Phone className="w-5 h-5 mr-2" />
              Get Free Consultation
            </a>

            <button
              onClick={handleExplore}
              className="inline-flex items-center justify-center border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition"
            >
              Explore Services
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
