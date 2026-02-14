import { Users, Clock, Star, ThumbsUp, BadgeCheck, Headphones } from 'lucide-react';

const reasons = [
  {
    icon: Users,
    title: 'Experienced Team',
    description: 'Skilled and trained painters with years of industry experience'
  },
  {
    icon: BadgeCheck,
    title: 'Premium Materials',
    description: 'Use of premium brands like Berger Paints and Dr. Fixit products'
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: 'We respect your time and ensure timely project completion'
  },
  {
    icon: Star,
    title: 'Professional Excellence',
    description: 'Team committed to excellence and attention to every detail'
  },
  {
    icon: ThumbsUp,
    title: 'Transparent Pricing',
    description: 'Competitive pricing with no hidden costs or surprises'
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    description: 'Dedicated support available throughout your project journey'
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-gold/20 rounded-full">
            <span className="text-gold font-semibold text-sm uppercase tracking-wide">Why Us</span>
          </div>
          <h2 className="text-4xl font-bold text-charcoal mb-4">Why Choose Royal India?</h2>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Your trusted partner in painting and damp proofing across West Bengal
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="flex items-start space-x-4 p-6 rounded-xl hover:bg-soft-gray transition border border-transparent hover:border-gold/30"
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-royal-600 rounded-lg flex items-center justify-center">
                  <reason.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-charcoal mb-2">{reason.title}</h3>
                <p className="text-muted">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-br from-royal-900 to-royal-700 rounded-2xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Service Areas</h3>
          <p className="text-xl text-white/90 mb-2">Kolkata & across West Bengal</p>
          <p className="text-white/80">Including Hooghly, Bhadreswar, Salt Lake, and surrounding regions</p>
        </div>
      </div>
    </section>
  );
}
