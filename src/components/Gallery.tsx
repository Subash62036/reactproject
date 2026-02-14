
import Interior from '../assests/images/Interior_after.jpeg';
import Commercial from '../assests/images/Commercial.jpeg';
import Premium from '../assests/images/Premium.jpeg';
import Damp_proofing from '../assests/images/Damp_proofing.jpeg';
import Wall_renovation from '../assests/images/Wall_renovation.jpeg';
import Color_onsultation from '../assests/images/Color_consultation.jpeg';

const projects = [
  {
    title: 'Interior Wall Painting',
    category: 'Residential',
    description: 'Custom wall art and premium Berger painting',
    image: Interior,
    link: '/projects/interior-wall-painting'
  },
  {
    title: 'Exterior Building Painting',
    category: 'Commercial',
    description: 'Complete exterior transformation with weatherproofing',
    image: Commercial,
    link: '/projects/exterior-building-painting'
  },
  {
    title: 'Texture Work & Designer Finishes',
    category: 'Premium',
    description: 'Premium texture finishes and stencil art',
    image: Premium,
    link: '/projects/texture-work'
  },
  {
    title: 'Damp Proofing Solutions',
    category: 'Treatment',
    description: 'Advanced waterproofing with Dr. Fixit',
    image: Damp_proofing,
    link: '/projects/damp-proofing'
  },
  {
    title: 'Wall Renovation & Repair',
    category: 'Renovation',
    description: 'Complete wall restoration and repair work',
    image: Wall_renovation,
    link: '/projects/wall-renovation'
  },
  {
    title: 'Color Consultation',
    category: 'Design',
    description: 'Professional color selection and consultation',
    image: Color_onsultation,
    link: '/projects/color-consultation'
  }
];
export default function Gallery() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-gold/20 rounded-full">
            <span className="text-gold font-semibold text-sm uppercase tracking-wide">
              Portfolio
            </span>
          </div>
          <h2 className="text-4xl font-bold text-charcoal mb-4">
            Recent Projects
          </h2>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Excellence delivered across Kolkata and West Bengal
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.link}
              className="group relative block overflow-hidden rounded-xl aspect-[4/3] shadow-lg hover:shadow-2xl transition"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${project.image})` }}
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition duration-300" />

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-6 text-white opacity-0 group-hover:opacity-100 transition duration-300">
                <span className="text-sm font-medium mb-2">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold mb-1">
                  {project.title}
                </h3>
                <p className="text-sm text-white/90">
                  {project.description}
                </p>
              </div>

              {/* Category Badge */}
              <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full z-10">
                <span className="text-xs font-semibold text-royal-600">
                  {project.category}
                </span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}

