import { motion } from 'motion/react';
import { MapPin, Award, Users, Camera } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="text-sm tracking-[0.3em] text-white/50 uppercase mb-4">About Us</p>
            <h1 className="text-4xl md:text-6xl font-light tracking-wider text-white mb-6">
              Where Art Meets Memory
            </h1>
            <p className="text-lg text-white/60 max-w-3xl mx-auto leading-relaxed">
              Preserving the essence of Bengali culture through stunning photography
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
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
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-6"
            >
              <div className="w-16 h-[1px] bg-white/30" />
              <h2 className="text-3xl md:text-4xl font-light tracking-wider text-white">
                Our Story
              </h2>
              <p className="text-lg text-white/70 leading-relaxed">
                Based in the heart of Kolkata, FrameLight Studio has been capturing life's most
                precious moments for over a decade. Our passion for photography goes beyond just
                taking pictures — we create timeless visual stories that you'll treasure forever.
              </p>
              <p className="text-lg text-white/70 leading-relaxed">
                We specialize in Bengali weddings, traditional ceremonies like Durga Puja, Diwali
                celebrations, and family gatherings. Our deep understanding of Bengali culture
                allows us to capture the authentic emotions and rituals that make your special
                moments unique.
              </p>
              <p className="text-lg text-white/70 leading-relaxed">
                With a team of award-winning photographers and state-of-the-art equipment, we
                blend traditional values with modern techniques to deliver photographs that are
                both artistic and meaningful.
              </p>
            </motion.div>
          </div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16 border-t border-b border-white/10"
          >
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 bg-white/5">
                  <Camera className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-3xl md:text-4xl font-light text-white mb-2">10+</h3>
              <p className="text-sm tracking-wider text-white/60 uppercase">Years Experience</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 bg-white/5">
                  <Users className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-3xl md:text-4xl font-light text-white mb-2">500+</h3>
              <p className="text-sm tracking-wider text-white/60 uppercase">Happy Clients</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 bg-white/5">
                  <Award className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-3xl md:text-4xl font-light text-white mb-2">15+</h3>
              <p className="text-sm tracking-wider text-white/60 uppercase">Awards Won</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 bg-white/5">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-3xl md:text-4xl font-light text-white mb-2">Kolkata</h3>
              <p className="text-sm tracking-wider text-white/60 uppercase">Based In</p>
            </div>
          </motion.div>

          {/* Values Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-24"
          >
            <h2 className="text-3xl md:text-4xl font-light tracking-wider text-white text-center mb-12">
              Our Values
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white/5 border border-white/10 p-8">
                <h3 className="text-xl font-light tracking-wider text-white mb-4">
                  Cultural Authenticity
                </h3>
                <p className="text-white/60 leading-relaxed">
                  We honor and preserve the rich traditions of Bengali culture in every frame we capture.
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 p-8">
                <h3 className="text-xl font-light tracking-wider text-white mb-4">
                  Artistic Excellence
                </h3>
                <p className="text-white/60 leading-relaxed">
                  Every photograph is crafted with attention to detail, composition, and emotion.
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 p-8">
                <h3 className="text-xl font-light tracking-wider text-white mb-4">
                  Personal Connection
                </h3>
                <p className="text-white/60 leading-relaxed">
                  We build relationships with our clients to truly understand and capture their unique stories.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
