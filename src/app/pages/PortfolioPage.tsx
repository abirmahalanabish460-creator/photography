import { motion } from 'motion/react';
import { useState } from 'react';

export function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'wedding', label: 'Weddings' },
    { id: 'traditional', label: 'Traditional Ceremonies' },
    { id: 'portrait', label: 'Portraits' },
    { id: 'cultural', label: 'Cultural Events' },
  ];

  const portfolioItems = [
    {
      title: 'Bengali Wedding Ceremony',
      image: 'https://images.unsplash.com/photo-1769500810743-5e5dd4fd5848?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZW5nYWxpJTIwd2VkZGluZyUyMGJyaWRlJTIwZ3Jvb20lMjBjZXJlbW9ueXxlbnwxfHx8fDE3NzQ3MzkzNjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'wedding',
      description: 'Traditional Bengali wedding rituals'
    },
    {
      title: 'Bridal Portrait',
      image: 'https://images.unsplash.com/photo-1654764746221-7bc58ef4dbad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBicmlkZSUyMGpld2VscnklMjB0cmFkaXRpb25hbCUyMHNhcmVlfGVufDF8fHx8MTc3NDczOTM2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'portrait',
      description: 'Bengali bride in traditional attire'
    },
    {
      title: 'Wedding Mandap',
      image: 'https://images.unsplash.com/photo-1774024050561-4ee0148c8526?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0cmFkaXRpb25hbCUyMHdlZGRpbmclMjBtYW5kYXB8ZW58MXx8fHwxNzc0NzM5MzY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'wedding',
      description: 'Beautiful mandap decoration'
    },
    {
      title: 'Durga Puja Celebration',
      image: 'https://images.unsplash.com/photo-1759486786590-75f4d62917c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkdXJnYSUyMHB1amElMjBwYW5kYWwlMjBrb2xrYXRhJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzc0NzM5MzY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'traditional',
      description: 'Kolkata Durga Puja pandal'
    },
    {
      title: 'Mehendi Ceremony',
      image: 'https://images.unsplash.com/photo-1562508548-69377b81ab9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3ZWRkaW5nJTIwbWVoZW5kaSUyMGhlbm5hJTIwY2VyZW1vbnl8ZW58MXx8fHwxNzc0NzM5MzY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'wedding',
      description: 'Intricate mehendi designs'
    },
    {
      title: 'Family Celebration',
      image: 'https://images.unsplash.com/photo-1774018563966-9c9f241a7ecf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZW5nYWxpJTIwZmFtaWx5JTIwY2VsZWJyYXRpb24lMjBpbmRvb3J8ZW58MXx8fHwxNzc0NzM5MzY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'cultural',
      description: 'Bengali family gathering'
    },
    {
      title: 'Cultural Dance Performance',
      image: 'https://images.unsplash.com/photo-1773114156068-2291df7d43e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjdWx0dXJhbCUyMGZlc3RpdmFsJTIwY2VsZWJyYXRpb24lMjBkYW5jZXxlbnwxfHx8fDE3NzQ3MzkzNjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'cultural',
      description: 'Traditional Indian dance'
    },
    {
      title: 'Traditional Feast',
      image: 'https://images.unsplash.com/photo-1767330855462-978574a857f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZW5nYWxpJTIwdHJhZGl0aW9uYWwlMjBmb29kJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzc0NzM5MzY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'traditional',
      description: 'Bengali cuisine celebration'
    },
    {
      title: 'Engagement Ceremony',
      image: 'https://images.unsplash.com/photo-1743685334937-fff33b849384?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBlbmdhZ2VtZW50JTIwY2VyZW1vbnklMjBjb3VwbGV8ZW58MXx8fHwxNzc0NzM5MzY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'wedding',
      description: 'Beautiful engagement moments'
    },
    {
      title: 'Kolkata Heritage',
      image: 'https://images.unsplash.com/photo-1767803556286-f484d1ebb9a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrb2xrYXRhJTIwaGVyaXRhZ2UlMjBidWlsZGluZyUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzQ3MzkzNjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'portrait',
      description: 'Kolkata architectural beauty'
    },
    {
      title: 'Traditional Portrait',
      image: 'https://images.unsplash.com/photo-1677083969186-9bf952940eb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcG9ydHJhaXQlMjBwaG90b2dyYXBoeSUyMHN0dWRpb3xlbnwxfHx8fDE3NzQ3MzkwNjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'portrait',
      description: 'Elegant portrait session'
    },
    {
      title: 'Cultural Festival',
      image: 'https://images.unsplash.com/photo-1671339911465-7e8c3944a762?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3ZWRkaW5nJTIwcGhvdG9ncmFwaHklMjBjZXJlbW9ueXxlbnwxfHx8fDE3NzQ3MzkwNjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'cultural',
      description: 'Vibrant cultural celebration'
    }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  return (
    <div className="pt-20 min-h-screen bg-zinc-950">
      {/* Header */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <p className="text-sm tracking-[0.3em] text-white/50 uppercase mb-4">Portfolio</p>
            <h1 className="text-4xl md:text-6xl font-light tracking-wider text-white mb-6">
              Our Work
            </h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Celebrating the beauty of Bengali traditions through our lens
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 tracking-wider uppercase text-sm transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-white text-black'
                    : 'bg-white/5 text-white/70 border border-white/20 hover:bg-white/10 hover:text-white'
                }`}
              >
                {category.label}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative h-96 overflow-hidden cursor-pointer bg-black"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-2xl font-light tracking-wider text-white mb-2 text-center">
                    {item.title}
                  </h3>
                  <p className="text-sm tracking-wider text-white/70 uppercase text-center">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
