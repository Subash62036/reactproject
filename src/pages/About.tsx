import { Check, Award, Users, Target, Zap } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white">
      <section className="py-20 bg-soft-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block mb-4 px-4 py-2 bg-gold/20 rounded-full">
              <span className="text-gold font-semibold text-sm uppercase tracking-wide">About Us</span>
            </div>
            <h2 className="text-4xl font-bold text-charcoal mb-4">About Royal India</h2>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              Your trusted partner in transforming spaces with premium painting and waterproofing solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-charcoal mb-6">Our Story</h3>
              <p className="text-muted text-lg leading-relaxed mb-4">
                Royal India is a leading painting and damp proofing company based in Kolkata, serving customers across West Bengal. We specialize in transforming residential and commercial properties with premium painting solutions and advanced waterproofing treatments.
              </p>
              <p className="text-muted text-lg leading-relaxed mb-4">
                With years of experience in the industry, we've built a reputation for excellence, reliability, and customer satisfaction. Our team of trained professionals uses only the highest quality materials from trusted brands like Berger Paints and Dr. Fixit.
              </p>
              <p className="text-muted text-lg leading-relaxed">
                We're committed to delivering projects on time, within budget, and to the highest standards of quality. Every project is treated with the utmost care and attention to detail.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl border border-soft-gray hover:border-gold/30 transition">
                <div className="flex items-start space-x-4">
                  <Award className="w-8 h-8 text-royal-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-lg font-bold text-charcoal mb-2">ISO 9001:2015 Certified</h4>
                    <p className="text-muted">International quality management certified company</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-soft-gray hover:border-gold/30 transition">
                <div className="flex items-start space-x-4">
                  <Users className="w-8 h-8 text-royal-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-lg font-bold text-charcoal mb-2">Experienced Team</h4>
                    <p className="text-muted">Skilled and trained professionals dedicated to excellence</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-soft-gray hover:border-gold/30 transition">
                <div className="flex items-start space-x-4">
                  <Zap className="w-8 h-8 text-royal-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-lg font-bold text-charcoal mb-2">Premium Materials</h4>
                    <p className="text-muted">Authorized applicator of Berger Paints & Dr. Fixit</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-charcoal mb-12 text-center">Our Values & Commitment</h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-soft-gray rounded-xl p-8 text-center border border-soft-gray hover:border-gold/30 transition">
              <Target className="w-12 h-12 text-gold mx-auto mb-4" />
              <h4 className="text-lg font-bold text-charcoal mb-2">Quality First</h4>
              <p className="text-muted">We never compromise on quality. Every project meets our highest standards.</p>
            </div>

            <div className="bg-soft-gray rounded-xl p-8 text-center border border-soft-gray hover:border-gold/30 transition">
              <Users className="w-12 h-12 text-gold mx-auto mb-4" />
              <h4 className="text-lg font-bold text-charcoal mb-2">Customer Focused</h4>
              <p className="text-muted">Your satisfaction is our priority. We listen and deliver beyond expectations.</p>
            </div>

            <div className="bg-soft-gray rounded-xl p-8 text-center border border-soft-gray hover:border-gold/30 transition">
              <Award className="w-12 h-12 text-gold mx-auto mb-4" />
              <h4 className="text-lg font-bold text-charcoal mb-2">Professional Integrity</h4>
              <p className="text-muted">Honest, transparent, and reliable in every interaction and project.</p>
            </div>

            <div className="bg-soft-gray rounded-xl p-8 text-center border border-soft-gray hover:border-gold/30 transition">
              <Zap className="w-12 h-12 text-gold mx-auto mb-4" />
              <h4 className="text-lg font-bold text-charcoal mb-2">Innovation</h4>
              <p className="text-muted">Using latest techniques and premium materials for superior results.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-soft-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-charcoal mb-12 text-center">What We Offer</h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl border border-soft-gray hover:border-gold/30 transition">
              <Check className="w-6 h-6 text-royal-600 mb-4" />
              <h4 className="text-lg font-bold text-charcoal mb-3">Free Consultation</h4>
              <p className="text-muted">Expert advice and guidance for your painting and waterproofing needs</p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-soft-gray hover:border-gold/30 transition">
              <Check className="w-6 h-6 text-royal-600 mb-4" />
              <h4 className="text-lg font-bold text-charcoal mb-3">Free Project Preview</h4>
              <p className="text-muted">Visualize your project before we begin work</p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-soft-gray hover:border-gold/30 transition">
              <Check className="w-6 h-6 text-royal-600 mb-4" />
              <h4 className="text-lg font-bold text-charcoal mb-3">Transparent Pricing</h4>
              <p className="text-muted">No hidden costs, clear quotes and fair pricing</p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-soft-gray hover:border-gold/30 transition">
              <Check className="w-6 h-6 text-royal-600 mb-4" />
              <h4 className="text-lg font-bold text-charcoal mb-3">On-Time Delivery</h4>
              <p className="text-muted">We respect your time and complete projects on schedule</p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-soft-gray hover:border-gold/30 transition">
              <Check className="w-6 h-6 text-royal-600 mb-4" />
              <h4 className="text-lg font-bold text-charcoal mb-3">Expert Team</h4>
              <p className="text-muted">Skilled and trained professionals with years of experience</p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-soft-gray hover:border-gold/30 transition">
              <Check className="w-6 h-6 text-royal-600 mb-4" />
              <h4 className="text-lg font-bold text-charcoal mb-3">Customer Support</h4>
              <p className="text-muted">Dedicated support throughout your project journey</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-royal-900 to-royal-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold mb-4">Service Areas</h3>
          <p className="text-xl text-white/90 mb-6">
            Proudly serving Kolkata and across West Bengal
          </p>
          <p className="text-white/80 max-w-2xl mx-auto">
            Including Hooghly, Bhadreswar, Salt Lake City, South Kolkata, North Kolkata, and surrounding regions in West Bengal
          </p>
        </div>
      </section>
    </div>
  );
}
