import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Camera, Instagram, Facebook, Mail, MapPin, Award, Users, ArrowRight, Phone } from 'lucide-react';

export function HomePage() {
  const featuredWork = [
    {
      title: 'Bengali Wedding',
      image: 'https://images.unsplash.com/photo-1769500810743-5e5dd4fd5848?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZW5nYWxpJTIwd2VkZGluZyUyMGJyaWRlJTIwZ3Jvb20lMjBjZXJlbW9ueXxlbnwxfHx8fDE3NzQ3MzkzNjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Weddings'
    },
    {
      title: 'Bridal Portrait',
      image: 'https://images.unsplash.com/photo-1654764746221-7bc58ef4dbad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBicmlkZSUyMGpld2VscnklMjB0cmFkaXRpb25hbCUyMHNhcmVlfGVufDF8fHx8MTc3NDczOTM2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Portraits'
    },
    {
      title: 'Durga Puja',
      image: 'https://images.unsplash.com/photo-1759486786590-75f4d62917c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkdXJnYSUyMHB1amElMjBwYW5kYWwlMjBrb2xrYXRhJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzc0NzM5MzY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Traditional'
    },
    {
      title: 'Mehendi Ceremony',
      image: 'https://images.unsplash.com/photo-1562508548-69377b81ab9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3ZWRkaW5nJTIwbWVoZW5kaSUyMGhlbm5hJTIwY2VyZW1vbnl8ZW58MXx8fHwxNzc0NzM5MzY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Cultural'
    }
  ];

  const services = [
    {
      title: 'Bengali Wedding Photography',
      description: 'Complete coverage of traditional rituals and ceremonies',
      icon: '💍'
    },
    {
      title: 'Traditional Ceremonies',
      description: 'Durga Puja, Annaprashan & cultural celebrations',
      icon: '🎊'
    },
    {
      title: 'Portrait & Family',
      description: 'Professional portraits in traditional attire',
      icon: '📸'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1769500810743-5e5dd4fd5848?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZW5nYWxpJTIwd2VkZGluZyUyMGJyaWRlJTIwZ3Jvb20lMjBjZXJlbW9ueXxlbnwxfHx8fDE3NzQ3MzkzNjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Bengali Wedding"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/90" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center mb-8"
          >
            <div className="w-16 h-16 flex items-center justify-center rounded-full border border-white/30 bg-white/5 backdrop-blur-sm">
              <Camera className="w-8 h-8 text-white" strokeWidth={1.5} />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-5xl md:text-7xl lg:text-8xl font-light tracking-[0.2em] text-white mb-6"
          >
            FRAMELIGHT
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-lg md:text-xl text-white/70 tracking-wider mb-4 uppercase"
          >
            Capturing Timeless Moments
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-base text-white/60 tracking-wide mb-12 max-w-2xl mx-auto"
          >
            Specializing in Bengali Weddings, Traditional Ceremonies & Cultural Celebrations
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-col md:flex-row items-center justify-center gap-6 mb-12"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/portfolio"
                className="inline-block px-8 py-3 bg-white text-black tracking-wider uppercase text-sm font-medium hover:bg-white/90 transition-colors duration-300"
              >
                View Portfolio
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/contact"
                className="inline-block px-8 py-3 border border-white/30 text-white tracking-wider uppercase text-sm font-medium hover:bg-white/10 transition-colors duration-300"
              >
                Book a Session
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex items-center justify-center gap-6"
          >
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-white transition-colors duration-300"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-white transition-colors duration-300"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="mailto:info@framelight.com"
              className="text-white/50 hover:text-white transition-colors duration-300"
            >
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-[1px] h-16 bg-gradient-to-b from-white/50 to-transparent"
          />
        </motion.div>
      </section>

      {/* About Preview Section */}
      <section className="relative py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1627917932033-74123f070958?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoeSUyMHN0dWRpbyUyMGludGVyaW9yJTIwbW9kZXJufGVufDF8fHx8MTc3NDczOTA2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Photography Studio"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <p className="text-sm tracking-[0.3em] text-white/50 uppercase">About Us</p>
              <h2 className="text-4xl md:text-5xl font-light tracking-wider text-white">
                Where Art Meets Memory
              </h2>
              <div className="w-16 h-[1px] bg-white/30" />
              <p className="text-lg text-white/70 leading-relaxed">
                Based in the heart of Kolkata, FrameLight Studio has been capturing life's most
                precious moments for over a decade. We specialize in Bengali weddings, traditional
                ceremonies like Durga Puja, and cultural celebrations.
              </p>
              <p className="text-lg text-white/70 leading-relaxed">
                Our deep understanding of Bengali culture allows us to capture the authentic
                emotions and rituals that make your special moments unique.
              </p>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6 pt-6">
                <div className="text-center">
                  <h3 className="text-3xl font-light text-white mb-1">10+</h3>
                  <p className="text-xs tracking-wider text-white/60 uppercase">Years</p>
                </div>
                <div className="text-center">
                  <h3 className="text-3xl font-light text-white mb-1">500+</h3>
                  <p className="text-xs tracking-wider text-white/60 uppercase">Clients</p>
                </div>
                <div className="text-center">
                  <h3 className="text-3xl font-light text-white mb-1">15+</h3>
                  <p className="text-xs tracking-wider text-white/60 uppercase">Awards</p>
                </div>
              </div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="pt-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-white hover:text-white/80 transition-colors duration-300 uppercase tracking-wider text-sm"
                >
                  Learn More About Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Work Preview */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="text-sm tracking-[0.3em] text-white/50 uppercase mb-4">Portfolio</p>
            <h2 className="text-4xl md:text-5xl font-light tracking-wider text-white mb-6">
              Featured Work
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Celebrating the beauty of Bengali traditions through our lens
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {featuredWork.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative h-80 overflow-hidden cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-sm tracking-[0.2em] text-white/70 uppercase mb-2">
                    {item.category}
                  </p>
                  <h3 className="text-xl font-light tracking-wider text-white">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 px-8 py-3 border border-white/30 text-white tracking-wider uppercase text-sm font-medium hover:bg-white/10 transition-colors duration-300"
              >
                View Full Portfolio
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="text-sm tracking-[0.3em] text-white/50 uppercase mb-4">Services</p>
            <h2 className="text-4xl md:text-5xl font-light tracking-wider text-white mb-6">
              What We Offer
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Professional photography services tailored to Bengali traditions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white/5 border border-white/10 p-8 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 text-center"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-light tracking-wider text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-white/60 leading-relaxed mb-4">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-8 py-3 bg-white text-black tracking-wider uppercase text-sm font-medium hover:bg-white/90 transition-colors duration-300"
              >
                View All Services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-24 bg-zinc-950 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-sm tracking-[0.3em] text-white/50 uppercase mb-4">Get In Touch</p>
              <h2 className="text-4xl md:text-5xl font-light tracking-wider text-white mb-6">
                Let's Create Together
              </h2>
              <p className="text-lg text-white/60 leading-relaxed mb-8">
                Ready to capture your special moments? Book a consultation today and let's
                discuss how we can bring your vision to life.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-white/70">
                  <Phone className="w-5 h-5" />
                  <a href="tel:+919876543210" className="hover:text-white transition-colors">
                    +91 98765 43210
                  </a>
                </div>
                <div className="flex items-center gap-3 text-white/70">
                  <Mail className="w-5 h-5" />
                  <a href="mailto:info@framelight.com" className="hover:text-white transition-colors">
                    info@framelight.com
                  </a>
                </div>
                <div className="flex items-center gap-3 text-white/70">
                  <MapPin className="w-5 h-5" />
                  <span>Park Street, Kolkata</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/contact"
                    className="inline-block px-8 py-3 bg-white text-black tracking-wider uppercase text-sm font-medium hover:bg-white/90 transition-colors duration-300"
                  >
                    Contact Us
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <a
                    href="tel:+919876543210"
                    className="inline-block px-8 py-3 border border-white/30 text-white tracking-wider uppercase text-sm font-medium hover:bg-white/10 transition-colors duration-300"
                  >
                    Call Now
                  </a>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative h-[400px] overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1767803556286-f484d1ebb9a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrb2xrYXRhJTIwaGVyaXRhZ2UlMjBidWlsZGluZyUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzQ3MzkzNjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Kolkata"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
