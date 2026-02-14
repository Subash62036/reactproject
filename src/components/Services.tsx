import { Paintbrush, Shield, Wrench, Sparkles, Home, Eye, Droplet, Wind, Zap, Building2, Hammer, Palette } from 'lucide-react';

const services = [
  {
    icon: Paintbrush,
    title: 'Interior Painting',
    description: 'Professional interior painting with premium Berger paints. From modern minimalist to classic elegant designs.'
  },
  {
    icon: Home,
    title: 'Exterior Painting',
    description: 'Weather-resistant exterior coatings to protect and beautify your building facade.'
  },
  {
    icon: Shield,
    title: 'Damp Proofing',
    description: 'Advanced waterproofing solutions against leaks, seepage, and moisture damage.'
  },
  {
    icon: Droplet,
    title: 'Waterproofing Solutions',
    description: 'Complete waterproofing systems using Dr. Fixit products for long-lasting protection.'
  },
  {
    icon: Wrench,
    title: 'Wall Repair & Renovation',
    description: 'Comprehensive repair services for old and damaged walls. Full renovation solutions available.'
  },
  {
    icon: Sparkles,
    title: 'Custom Wall Finishes',
    description: 'Texture, stencil art, designer effects, and premium enamel finishes for unique aesthetics.'
  },
  {
    icon: Wind,
    title: 'Cool & Seal Roof Treatment',
    description: 'Advanced roof coating for temperature control and protection against elements.'
  },
  {
    icon: Palette,
    title: 'Color Consultation',
    description: 'Expert color selection and design consultation to enhance your property aesthetic.'
  },
  {
    icon: Building2,
    title: 'Commercial Painting',
    description: 'Large-scale painting projects for offices, retail spaces, and industrial properties.'
  },
  {
    icon: Zap,
    title: 'Weatherproofing',
    description: 'Complete weatherproofing solutions for protection against harsh climate conditions.'
  },
  {
    icon: Hammer,
    title: 'Surface Preparation',
    description: 'Professional surface cleaning, priming, and preparation for optimal paint adhesion.'
  },
  {
    icon: Eye,
    title: 'Free Consultation & Preview',
    description: 'Get expert advice and see a detailed preview of your project. No obligation, no hidden charges.'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-soft-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-gold/20 rounded-full">
            <span className="text-gold font-semibold text-sm uppercase tracking-wide">Our Expertise</span>
          </div>
          <h2 className="text-4xl font-bold text-charcoal mb-4">Comprehensive Services</h2>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            From residential interiors to commercial exteriors, we offer complete painting, waterproofing, and renovation solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition border border-soft-gray hover:border-gold/30 group"
            >
              <div className="w-14 h-14 bg-royal-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-gold/20 transition">
                <service.icon className="w-7 h-7 text-royal-600 group-hover:text-gold transition" />
              </div>
              <h3 className="text-xl font-bold text-charcoal mb-3">{service.title}</h3>
              <p className="text-muted leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
