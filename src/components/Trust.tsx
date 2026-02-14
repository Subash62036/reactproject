import { Award, CheckCircle, Shield } from 'lucide-react';

export default function Trust() {
  return (
    <section className="py-20 bg-gradient-to-br from-soft-gray to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-gold/20 rounded-full">
            <span className="text-gold font-semibold text-sm uppercase tracking-wide">Certifications & Partners</span>
          </div>
          <h2 className="text-4xl font-bold text-charcoal mb-4">Trusted Excellence</h2>
          <p className="text-xl text-muted">Quality certified and authorized partnerships</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-xl shadow-sm text-center border border-soft-gray hover:border-gold/30 transition">
            <div className="w-16 h-16 bg-royal-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-royal-600" />
            </div>
            <h3 className="text-lg font-bold text-charcoal mb-2">ISO 9001:2015 Certified</h3>
            <p className="text-muted">International quality management standards</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm text-center border border-soft-gray hover:border-gold/30 transition">
            <div className="w-16 h-16 bg-royal-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-royal-600" />
            </div>
            <h3 className="text-lg font-bold text-charcoal mb-2">Berger Paints Authorized</h3>
            <p className="text-muted">Official applicator of Berger Paints India Ltd.</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm text-center border border-soft-gray hover:border-gold/30 transition">
            <div className="w-16 h-16 bg-royal-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-royal-600" />
            </div>
            <h3 className="text-lg font-bold text-charcoal mb-2">Dr. Fixit Authorized</h3>
            <p className="text-muted">Certified waterproofing expert applicator</p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-12">
          <div className="bg-white px-8 py-6 rounded-lg shadow-sm border border-soft-gray">
            <p className="text-2xl font-bold text-royal-600">Berger Paints</p>
            <p className="text-sm text-muted">Since 1760</p>
          </div>
          <div className="bg-white px-8 py-6 rounded-lg shadow-sm border border-soft-gray">
            <p className="text-2xl font-bold text-royal-600">Dr. Fixit</p>
            <p className="text-sm text-muted">Waterproofing Expert</p>
          </div>
        </div>
      </div>
    </section>
  );
}
