import { ArrowRight, Star } from 'lucide-react';

/* ===============================
   IMAGE IMPORTS
   =============================== */
import interiorBefore from '../assests/images/Interior.jpeg';
import interiorAfter from '../assests/images/Interior.jpeg';
import Premium from '../assests/images/Premium.jpeg';

/* ===============================
   DATA
   =============================== */
const portfolioProjects = [
  {
    id: 1,
    title: 'Residential Interior Transformation',
    location: 'Salt Lake, Kolkata',
    category: 'Interior Painting',
    description: 'Complete interior painting with custom wall finishes',
    rating: 5,
    details: 'Premium Berger paint with texture work. Client satisfaction: Outstanding',
    beforeImage: interiorBefore,
    afterImage: Premium
  },
  {
    id: 2,
    title: 'Commercial Building Exterior',
    location: 'Hooghly District',
    category: 'Exterior Painting',
    description: 'Large-scale exterior coating and weatherproofing',
    rating: 5,
    details: 'Weather-resistant coating applied. Project completed on schedule',
    beforeImage: interiorBefore,
    afterImage: interiorAfter
  },
  {
    id: 3,
    title: 'Damp Proofing Solutions',
    location: 'Bhadreswar',
    category: 'Waterproofing',
    description: 'Advanced damp proofing and waterproofing treatment',
    rating: 5,
    details: 'Dr. Fixit waterproofing system used for long-term protection',
    beforeImage: interiorBefore,
    afterImage: interiorAfter
  },
  {
    id: 4,
    title: 'Wall Renovation & Repair',
    location: 'Kolkata',
    category: 'Renovation',
    description: 'Complete wall repair and restoration project',
    rating: 5,
    details: 'Surface preparation and structural repair completed',
    beforeImage: interiorBefore,
    afterImage: interiorAfter
  },
  {
    id: 5,
    title: 'Custom Texture Work',
    location: 'South Kolkata',
    category: 'Designer Finishes',
    description: 'Premium texture and stencil art work',
    rating: 5,
    details: 'Designer finishes with custom patterns and textures',
    beforeImage: interiorBefore,
    afterImage: interiorAfter
  },
  {
    id: 6,
    title: 'Roof Treatment & Sealing',
    location: 'Central Kolkata',
    category: 'Roof Treatment',
    description: 'Cool & Seal roof treatment application',
    rating: 5,
    details: 'Improved insulation and water resistance achieved',
    beforeImage: interiorBefore,
    afterImage: interiorAfter
  }
];

/* ===============================
   COMPONENT
   =============================== */
export default function Portfolio() {
  return (
    <section className="py-20 bg-soft-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-gold/20 rounded-full">
            <span className="text-gold font-semibold text-sm uppercase tracking-wide">
              Our Work
            </span>
          </div>
          <h2 className="text-4xl font-bold text-charcoal mb-4">
            Portfolio & Case Studies
          </h2>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Explore our completed projects across Kolkata and West Bengal
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition border border-soft-gray hover:border-gold/30"
            >
              {/* Images */}
              <div className="relative h-48 overflow-hidden">
                <div className="grid grid-cols-2 h-full md:hidden">
                  <img src={project.beforeImage} className="object-cover" />
                  <img src={project.afterImage} className="object-cover" />
                </div>

                <div className="hidden md:block h-full relative">
                  <img
                    src={project.beforeImage}
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                  />
                  <img
                    src={project.afterImage}
                    className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-sm text-gold font-semibold uppercase">{project.category}</p>
                <h3 className="text-lg font-bold text-charcoal mt-1">{project.title}</h3>
                <p className="text-sm text-muted">{project.location}</p>
                <p className="text-sm text-muted mt-3">{project.description}</p>

                <div className="flex items-center mt-4">
                  {[...Array(project.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>

                <p className="mt-3 text-sm bg-gold/10 p-3 rounded-lg">
                  {project.details}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Real Transformation Statement */}
        <div className="mt-20 text-center max-w-3xl mx-auto">
          <h3 className="text-3xl font-bold text-charcoal mb-4">
            Real Transformations, Real Homes
          </h3>
          <p className="text-lg text-muted">
            All images shown are from real Royal India projects — no stock photos.
          </p>
        </div>

        {/* Work Process */}
        <div className="mt-20 bg-white rounded-xl p-12 border border-soft-gray">
          <h3 className="text-3xl font-bold text-center mb-10">
            Our Simple Work Process
          </h3>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {['Free Consultation', 'Free Estimate', 'Execution', 'Final Handover'].map(
              (step, i) => (
                <div key={i}>
                  <div className="text-4xl font-bold text-gold mb-2">
                    {`0${i + 1}`}
                  </div>
                  <p className="font-semibold">{step}</p>
                </div>
              )
            )}
          </div>
        </div>

        {/* Why Choose */}
        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            'Premium Materials',
            'Expert Team',
            'On-Time Delivery',
            'Affordable Pricing',
            'Trusted in Kolkata',
            'Long-Lasting Results'
          ].map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-xl text-center border">
              <p className="font-semibold">{item}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 bg-white rounded-xl p-12 border border-soft-gray text-center">
          <h3 className="text-3xl font-bold mb-4">
            Ready to Transform Your Space?
          </h3>
          <p className="text-xl text-muted mb-8">
            Get a free consultation today
          </p>
          <a
            href="tel:+919748262868"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-royal-600 to-royal-700 text-white rounded-lg"
          >
            Call Now <ArrowRight className="ml-2" />
          </a>
        </div>

      </div>
    </section>
  );
}
