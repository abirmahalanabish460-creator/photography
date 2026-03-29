import { motion } from 'motion/react';
import { Link } from 'react-router';

export function ServicesPage() {
  const services = [
    {
      title: 'Bengali Wedding Photography',
      description: 'Complete coverage of your special day including all traditional Bengali wedding rituals - Gaye Holud, Bor Boron, Saat Paak, Subho Drishti, and more. We capture every emotion and tradition with artistic excellence.',
      icon: '💍',
      features: [
        'Pre-wedding photoshoot',
        'Gaye Holud ceremony',
            'Complete wedding day coverage',
        'Traditional rituals documentation',
        'Candid moments',
        'High-resolution photos & album'
      ],
      image: 'https://images.unsplash.com/photo-1769500810743-5e5dd4fd5848?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZW5nYWxpJTIwd2VkZGluZyUyMGJyaWRlJTIwZ3Jvb20lMjBjZXJlbW9ueXxlbnwxfHx8fDE3NzQ3MzkzNjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Traditional Ceremonies',
      description: 'Documentation of important Bengali ceremonies and festivals including Durga Puja, Lakshmi Puja, Annaprashan (rice ceremony), and other cultural celebrations with cultural sensitivity and artistic vision.',
      icon: '🎊',
      features: [
        'Durga Puja & festival coverage',
        'Annaprashan ceremonies',
        'Birthday celebrations',
        'Family gatherings',
        'Religious rituals',
        'Custom packages available'
      ],
      image: 'https://images.unsplash.com/photo-1759486786590-75f4d62917c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkdXJnYSUyMHB1amElMjBwYW5kYWwlMjBrb2xrYXRhJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzc0NzM5MzY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Portrait & Family Photography',
      description: 'Professional portrait sessions capturing your unique personality and family bonds. Traditional attire photography in saree, dhoti-kurta, and contemporary styles in our studio or on-location.',
      icon: '📸',
      features: [
        'Individual portraits',
        'Family portraits',
        'Traditional attire sessions',
        'Studio & outdoor shoots',
        'Professional retouching',
        'Printed portraits & frames'
      ],
      image: 'https://images.unsplash.com/photo-1654764746221-7bc58ef4dbad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBicmlkZSUyMGpld2VscnklMjB0cmFkaXRpb25hbCUyMHNhcmVlfGVufDF8fHx8MTc3NDczOTM2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Corporate & Event Photography',
      description: 'Professional coverage of corporate events, conferences, product launches, and business gatherings. We deliver high-quality images perfect for marketing and promotional purposes.',
      icon: '🏢',
      features: [
        'Corporate events',
        'Conference coverage',
        'Product launches',
        'Team photography',
        'Event documentation',
        'Same-day delivery options'
      ],
      image: 'https://images.unsplash.com/photo-1773114156068-2291df7d43e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjdWx0dXJhbCUyMGZlc3RpdmFsJTIwY2VsZWJyYXRpb24lMjBkYW5jZXxlbnwxfHx8fDE3NzQ3MzkzNjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Pre-Wedding Shoots',
      description: 'Romantic pre-wedding photography sessions at stunning locations in and around Kolkata. We create cinematic stories that showcase your love and chemistry before the big day.',
      icon: '💑',
      features: [
        'Multiple location options',
        'Kolkata heritage sites',
        'Outdoor & studio sessions',
        'Costume & styling suggestions',
        'Cinematic videos',
        'Custom albums & prints'
      ],
      image: 'https://images.unsplash.com/photo-1743685334937-fff33b849384?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBlbmdhZ2VtZW50JTIwY2VyZW1vbnklMjBjb3VwbGV8ZW58MXx8fHwxNzc0NzM5MzY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Video Production',
      description: 'Cinematic video production services for weddings, events, and commercial projects. We create stunning films that tell your story with emotion and artistry.',
      icon: '🎥',
      features: [
        'Wedding films',
        'Highlight videos',
        'Commercial videos',
        'Documentary style',
        'Drone footage',
        '4K quality output'
      ],
      image: 'https://images.unsplash.com/photo-1774018563966-9c9f241a7ecf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZW5nYWxpJTIwZmFtaWx5JTIwY2VsZWJyYXRpb24lMjBpbmRvb3J8ZW58MXx8fHwxNzc0NzM5MzY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  return (
    <div className="pt-20 min-h-screen bg-black">
      {/* Header */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="text-sm tracking-[0.3em] text-white/50 uppercase mb-4">Services</p>
            <h1 className="text-4xl md:text-6xl font-light tracking-wider text-white mb-6">
              What We Offer
            </h1>
            <p className="text-lg text-white/60 max-w-3xl mx-auto leading-relaxed">
              Comprehensive photography services tailored to Bengali traditions and modern preferences
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Image */}
                <div className={`relative h-[400px] overflow-hidden ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-6 left-6 text-6xl">
                    {service.icon}
                  </div>
                </div>

                {/* Content */}
                <div className={`space-y-6 ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                  <h2 className="text-3xl md:text-4xl font-light tracking-wider text-white">
                    {service.title}
                  </h2>
                  <div className="w-16 h-[1px] bg-white/30" />
                  <p className="text-lg text-white/70 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="space-y-3">
                    {service.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-white/50 rounded-full" />
                        <span className="text-white/60">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="pt-4"
                  >
                    <Link
                      to="/contact"
                      className="inline-block px-8 py-3 bg-white text-black tracking-wider uppercase text-sm font-medium hover:bg-white/90 transition-colors duration-300"
                    >
                      Book Now
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-light tracking-wider text-white mb-6">
              Not Sure Which Package to Choose?
            </h2>
            <p className="text-lg text-white/60 mb-8 leading-relaxed">
              Contact us for a personalized consultation. We'll help you choose the perfect package
              for your special occasion and can create custom packages to suit your needs.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/contact"
                className="inline-block px-8 py-3 border border-white/30 text-white tracking-wider uppercase text-sm font-medium hover:bg-white/10 transition-colors duration-300"
              >
                Get in Touch
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
