import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section className="py-20 bg-soft-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-gold/20 rounded-full">
            <span className="text-gold font-semibold text-sm uppercase tracking-wide">Get In Touch</span>
          </div>
          <h2 className="text-4xl font-bold text-charcoal mb-4">Contact Us</h2>
          <p className="text-xl text-muted">Contact us today for a free consultation and project preview</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-soft-gray">
              <h3 className="text-2xl font-bold text-charcoal mb-6">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-royal-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal mb-1">Phone Numbers</p>
                    <a href="tel:+919748262868" className="text-royal-600 hover:text-royal-700 block">+91 97482 62868</a>
                    <a href="tel:+917890755503" className="text-royal-600 hover:text-royal-700 block">+91 78907 55503</a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-royal-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal mb-1">Email</p>
                    <a href="mailto:ayan186dey@gmail.com" className="text-royal-600 hover:text-royal-700">ayan186dey@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-royal-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal mb-2">Registered Office</p>
                    <p className="text-muted leading-relaxed">
                      Vill.- Dhobapukur, P.O.-Bighati,<br />
                      P.S. - Bhadreswar, Dist.: Hooghly<br />
                      Pin - 712124
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-royal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-royal-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal mb-2">Correspondence Office</p>
                    <p className="text-muted leading-relaxed">
                      EE Block, Sector - II,<br />
                      Salt Lake City, Kolkata - 700091
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-royal-900 to-royal-700 p-8 rounded-xl text-white">
              <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Space?</h3>
              <p className="text-white/90 mb-6 leading-relaxed">
                Get a free consultation and preview of your project. Our experts are ready to help you bring your vision to life.
              </p>

              <div className="space-y-4">
                <a
                  href="tel:+919748262868"
                  className="flex items-center justify-center w-full bg-gold text-charcoal px-6 py-4 rounded-lg font-semibold hover:bg-opacity-90 transition"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now for Free Consultation
                </a>

                <a
                  href="https://wa.me/919748262868"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full bg-green-500 text-white px-6 py-4 rounded-lg font-semibold hover:bg-green-600 transition"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp Us
                </a>
              </div>
            </div>

            <div className="bg-soft-gray p-8 rounded-xl border border-gold/20">
              <h3 className="text-xl font-bold text-charcoal mb-4">Business Hours</h3>
              <div className="space-y-2 text-charcoal">
                <div className="flex justify-between">
                  <span className="font-medium">Monday - Saturday</span>
                  <span>9:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Sunday</span>
                  <span>10:00 AM - 5:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
