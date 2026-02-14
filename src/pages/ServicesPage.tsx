import { Paintbrush, Shield, Wrench, Sparkles, Home, Eye, Droplet, Wind, Zap, Building2, Hammer, Palette, Check, ArrowRight } from 'lucide-react';

const servicesDetails = [
  {
    icon: Paintbrush,
    title: 'Interior Painting',
    description: 'Professional interior painting with premium Berger paints',
    details: [
      'Modern minimalist to classic elegant designs',
      'Wall art and custom finishes',
      'Professional color selection and consultation',
      'Perfect for residential and commercial spaces'
    ]
  },
  {
    icon: Home,
    title: 'Exterior Painting',
    description: 'Weather-resistant exterior coatings and protection',
    details: [
      'Durable exterior coatings',
      'Building facade beautification',
      'Protection against harsh weather',
      'Complete exterior transformation'
    ]
  },
  {
    icon: Shield,
    title: 'Damp Proofing',
    description: 'Advanced solutions against moisture and water damage',
    details: [
      'Protection against leaks and seepage',
      'Moisture damage prevention',
      'Professional damp treatment',
      'Long-lasting protection'
    ]
  },
  {
    icon: Droplet,
    title: 'Waterproofing Solutions',
    description: 'Complete waterproofing using Dr. Fixit products',
    details: [
      'Advanced waterproofing systems',
      'Dr. Fixit certified application',
      'Long-lasting water protection',
      'Expert application and guarantee'
    ]
  },
  {
    icon: Wrench,
    title: 'Wall Repair & Renovation',
    description: 'Comprehensive wall repair and renovation services',
    details: [
      'Old wall restoration',
      'Damage assessment and repair',
      'Full renovation solutions',
      'Surface preparation included'
    ]
  },
  {
    icon: Sparkles,
    title: 'Custom Wall Finishes',
    description: 'Unique textures, stencils, and designer effects',
    details: [
      'Texture work and finishes',
      'Stencil art and patterns',
      'Designer wall effects',
      'Premium enamel finishes'
    ]
  },
  {
    icon: Wind,
    title: 'Cool & Seal Roof Treatment',
    description: 'Advanced roof coating for protection and efficiency',
    details: [
      'Temperature control coating',
      'Weather protection',
      'Long-lasting seal',
      'Energy-efficient solution'
    ]
  },
  {
    icon: Palette,
    title: 'Color Consultation',
    description: 'Expert color selection and design consultation',
    details: [
      'Professional color matching',
      'Design recommendations',
      'Aesthetic enhancement',
      'Perfect color for your space'
    ]
  },
  {
    icon: Building2,
    title: 'Commercial Painting',
    description: 'Large-scale painting for commercial properties',
    details: [
      'Office and retail painting',
      'Industrial coating solutions',
      'Professional project management',
      'On-time delivery guaranteed'
    ]
  },
  {
    icon: Zap,
    title: 'Weatherproofing',
    description: 'Complete protection against harsh weather',
    details: [
      'Climate-resistant coatings',
      'UV protection',
      'Moisture protection',
      'Extended durability'
    ]
  },
  {
    icon: Hammer,
    title: 'Surface Preparation',
    description: 'Professional surface cleaning and priming',
    details: [
      'Thorough surface cleaning',
      'Damage assessment',
      'Professional priming',
      'Optimal paint adhesion'
    ]
  },
  {
    icon: Eye,
    title: 'Free Consultation & Preview',
    description: 'Expert guidance with detailed project preview',
    details: [
      'Free expert consultation',
      'Detailed project preview',
      'No obligation',
      'No hidden charges'
    ]
  }
];

export default function ServicesPage() {
  return (
    <div className="bg-white">
      <section className="py-20 bg-soft-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block mb-4 px-4 py-2 bg-gold/20 rounded-full">
              <span className="text-gold font-semibold text-sm uppercase tracking-wide">Services</span>
            </div>
            <h2 className="text-4xl font-bold text-charcoal mb-4">Our Services</h2>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              Comprehensive painting and waterproofing solutions for all your needs
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesDetails.map((service, index) => (
              <div
                key={index}
                className="bg-soft-gray rounded-xl p-8 border border-soft-gray hover:border-gold/30 transition group"
              >
                <div className="w-14 h-14 bg-royal-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-gold/20 transition">
                  <service.icon className="w-7 h-7 text-royal-600 group-hover:text-gold transition" />
                </div>

                <h3 className="text-xl font-bold text-charcoal mb-3">{service.title}</h3>
                <p className="text-muted mb-6">{service.description}</p>

                <ul className="space-y-3">
                  {service.details.map((detail, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-royal-600 flex-shrink-0 mt-0.5" />
                      <span className="text-charcoal font-medium">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-soft-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl p-12 border border-soft-gray">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-charcoal mb-6">Why Choose Our Services?</h3>
                <ul className="space-y-4">
                  <li className="flex items-start space-x-4">
                    <Check className="w-6 h-6 text-royal-600 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-charcoal mb-1">ISO 9001:2015 Certified</h4>
                      <p className="text-muted">International quality standards</p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-4">
                    <Check className="w-6 h-6 text-royal-600 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-charcoal mb-1">Premium Materials</h4>
                      <p className="text-muted">Berger Paints & Dr. Fixit authorized</p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-4">
                    <Check className="w-6 h-6 text-royal-600 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-charcoal mb-1">Expert Team</h4>
                      <p className="text-muted">Trained professionals with experience</p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-4">
                    <Check className="w-6 h-6 text-royal-600 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-charcoal mb-1">On-Time Delivery</h4>
                      <p className="text-muted">Project completion guaranteed</p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-4">
                    <Check className="w-6 h-6 text-royal-600 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-charcoal mb-1">Transparent Pricing</h4>
                      <p className="text-muted">No hidden costs or surprises</p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-4">
                    <Check className="w-6 h-6 text-royal-600 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-charcoal mb-1">Free Consultation</h4>
                      <p className="text-muted">Expert advice with project preview</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-royal-900 to-royal-700 rounded-xl p-10 text-white">
                <h3 className="text-2xl font-bold mb-6">Ready to Get Started?</h3>
                <p className="text-white/90 mb-8 leading-relaxed">
                  Contact us today for a free consultation and detailed preview of how we can transform your property.
                </p>

                <div className="space-y-4">
                  <a
                    href="tel:+919748262868"
                    className="flex items-center justify-between w-full bg-gold text-charcoal px-6 py-4 rounded-lg font-semibold hover:bg-opacity-90 transition"
                  >
                    <span>Call: +91 97482 62868</span>
                    <ArrowRight className="w-5 h-5" />
                  </a>

                  <a
                    href="tel:+917890755503"
                    className="flex items-center justify-between w-full bg-white/10 text-white px-6 py-4 rounded-lg font-semibold hover:bg-white/20 transition"
                  >
                    <span>Call: +91 78907 55503</span>
                    <ArrowRight className="w-5 h-5" />
                  </a>

                  <a
                    href="https://wa.me/919748262868"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between w-full bg-green-500 text-white px-6 py-4 rounded-lg font-semibold hover:bg-green-600 transition"
                  >
                    <span>WhatsApp Us</span>
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>

                <p className="text-white/70 text-sm mt-6 text-center">
                  No obligation. Free consultation & preview
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
