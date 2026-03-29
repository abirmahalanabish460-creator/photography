import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

export function ContactPage() {
  return (
    <div className="pt-20 min-h-screen bg-black">
      {/* Header */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <p className="text-sm tracking-[0.3em] text-white/50 uppercase mb-4">Get In Touch</p>
            <h1 className="text-4xl md:text-6xl font-light tracking-wider text-white mb-6">
              Let's Create Together
            </h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Ready to capture your special moments? We'd love to hear from you
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Contact Info - 2 columns */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <h2 className="text-3xl font-light tracking-wider text-white mb-6">
                  Visit Our Studio
                </h2>
                <p className="text-white/60 leading-relaxed mb-8">
                  Book a consultation at our Kolkata studio to discuss your photography needs.
                  We're here to bring your vision to life.
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 bg-white/5 flex-shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm tracking-wider text-white/50 uppercase mb-2">Location</p>
                    <p className="text-white leading-relaxed">
                      123 Park Street<br />
                      Near South City Mall<br />
                      Kolkata, West Bengal 700016<br />
                      India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 bg-white/5 flex-shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm tracking-wider text-white/50 uppercase mb-2">Phone</p>
                    <a 
                      href="tel:+919876543210" 
                      className="text-white hover:text-white/80 transition-colors block"
                    >
                      +91 98765 43210
                    </a>
                    <a 
                      href="tel:+919876543211" 
                      className="text-white/70 hover:text-white transition-colors text-sm"
                    >
                      +91 98765 43211
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 bg-white/5 flex-shrink-0">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm tracking-wider text-white/50 uppercase mb-2">Email</p>
                    <a 
                      href="mailto:info@framelight.com" 
                      className="text-white hover:text-white/80 transition-colors block"
                    >
                      info@framelight.com
                    </a>
                    <a 
                      href="mailto:bookings@framelight.com" 
                      className="text-white/70 hover:text-white transition-colors text-sm"
                    >
                      bookings@framelight.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 bg-white/5 flex-shrink-0">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm tracking-wider text-white/50 uppercase mb-2">Working Hours</p>
                    <p className="text-white">
                      Monday - Saturday<br />
                      <span className="text-white/70">10:00 AM - 7:00 PM</span>
                    </p>
                    <p className="text-white mt-2">
                      Sunday<br />
                      <span className="text-white/70">By Appointment Only</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="relative h-64 bg-white/5 border border-white/10 overflow-hidden mt-8">
                <img
                  src="https://images.unsplash.com/photo-1767803556286-f484d1ebb9a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrb2xrYXRhJTIwaGVyaXRhZ2UlMjBidWlsZGluZyUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzQ3MzkzNjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Kolkata location"
                  className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <MapPin className="w-12 h-12 text-white" />
                </div>
              </div>
            </motion.div>

            {/* Contact Form - 3 columns */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="lg:col-span-3"
            >
              <div className="bg-white/5 border border-white/10 p-8 md:p-12 backdrop-blur-sm">
                <h2 className="text-2xl font-light tracking-wider text-white mb-2">
                  Send us a Message
                </h2>
                <p className="text-white/60 mb-8">
                  Fill out the form below and we'll get back to you within 24 hours
                </p>

                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm tracking-wider text-white/70 uppercase mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        className="w-full bg-white/5 border border-white/20 px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm tracking-wider text-white/70 uppercase mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        required
                        className="w-full bg-white/5 border border-white/20 px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm tracking-wider text-white/70 uppercase mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      className="w-full bg-white/5 border border-white/20 px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm tracking-wider text-white/70 uppercase mb-2">
                      Service Type *
                    </label>
                    <select
                      id="service"
                      required
                      className="w-full bg-white/5 border border-white/20 px-4 py-3 text-white focus:outline-none focus:border-white/40 transition-colors"
                    >
                      <option value="">Select a service</option>
                      <option value="wedding">Bengali Wedding Photography</option>
                      <option value="traditional">Traditional Ceremonies</option>
                      <option value="portrait">Portrait & Family Photography</option>
                      <option value="corporate">Corporate & Events</option>
                      <option value="prewedding">Pre-Wedding Shoot</option>
                      <option value="video">Video Production</option>
                      <option value="other">Other / Custom Package</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="date" className="block text-sm tracking-wider text-white/70 uppercase mb-2">
                      Event Date (if applicable)
                    </label>
                    <input
                      type="date"
                      id="date"
                      className="w-full bg-white/5 border border-white/20 px-4 py-3 text-white focus:outline-none focus:border-white/40 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm tracking-wider text-white/70 uppercase mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={6}
                      required
                      className="w-full bg-white/5 border border-white/20 px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors resize-none"
                      placeholder="Tell us about your event, photography needs, and any specific requirements..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-white text-black py-4 tracking-wider uppercase text-sm font-medium hover:bg-white/90 transition-colors duration-300 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </motion.button>

                  <p className="text-sm text-white/50 text-center">
                    * Required fields. We respect your privacy and will never share your information.
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Contact CTA */}
      <section className="py-16 bg-zinc-950">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl md:text-3xl font-light tracking-wider text-white mb-4">
              Prefer to Talk Directly?
            </h2>
            <p className="text-white/60 mb-8">
              Call us or WhatsApp for immediate assistance and quick quotes
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href="tel:+919876543210"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-8 py-3 bg-white text-black tracking-wider uppercase text-sm font-medium hover:bg-white/90 transition-colors duration-300"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </motion.a>
              <motion.a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-8 py-3 border border-white/30 text-white tracking-wider uppercase text-sm font-medium hover:bg-white/10 transition-colors duration-300"
              >
                WhatsApp Us
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
