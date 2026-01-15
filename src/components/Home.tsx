import React from 'react';
import { motion } from 'framer-motion';

const Home: React.FC = () => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background - You can replace this with actual game artwork */}
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/20 via-black to-black">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2000')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
        </div>

        {/* Floating particles effect */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Game Logo/Title */}
            <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-bold mb-6 tracking-wider">
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent drop-shadow-2xl">
                EITHRIA
              </span>
            </h1>
            
            <p className="font-display text-2xl md:text-4xl mb-8 text-gray-300 tracking-wide">
              The Tale of Wesimare
            </p>

            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
              Embark on an epic journey through mystical lands where ancient magic meets destiny.
              Uncover the secrets of Wesimare in this immersive action-adventure RPG.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
              <a
                href="https://store.steampowered.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-4 bg-accent hover:bg-accent-hover text-white rounded-lg font-bold text-lg transition-all duration-300 glow-red hover:glow-red-strong hover:scale-105 transform"
              >
                Wishlist on Steam
              </a>
              <a
                href="#about"
                className="px-10 py-4 border-2 border-gray-700 hover:border-accent text-white rounded-lg font-bold text-lg transition-all duration-300 hover:bg-accent/10"
              >
                Learn More
              </a>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-center"
            >
              <p className="text-gray-500 mb-2">Join the community</p>
              <p className="text-2xl font-bold text-white">
                Join <span className="text-accent">5,000+</span> players waiting for release
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-gray-600 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Join Email Section */}
      <section className="py-20 bg-gradient-to-b from-black to-secondary">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <a
              href="#newsletter"
              className="inline-block px-8 py-4 bg-accent hover:bg-accent-hover text-white rounded-lg font-bold text-lg transition-all duration-300 glow-red hover:glow-red-strong mb-6"
            >
              Join Email List
            </a>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Get exclusive updates on playtests, new trailers, and launch offers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {/* Video 1 */}
            <div className="bg-black rounded-xl overflow-hidden border border-gray-900 hover:border-accent transition-all group">
              <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                  <p className="text-gray-400">Gameplay Trailer</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Eithria - World Showcase</h3>
                <p className="text-gray-400">Explore the breathtaking world of Eithria</p>
              </div>
            </div>

            {/* Video 2 */}
            <div className="bg-black rounded-xl overflow-hidden border border-gray-900 hover:border-accent transition-all group">
              <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                  <p className="text-gray-400">Dev Diary</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Behind the Scenes</h3>
                <p className="text-gray-400">See how we're crafting the world of Wesimare</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Game Section */}
      <section id="about" className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-center mb-12">
              Welcome to <span className="text-accent">Eithria</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-12 mb-16">
              {/* Left Side - Decorative Element */}
              <div className="flex items-center justify-center">
                <div className="w-64 h-64 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 blur-3xl"></div>
              </div>

              {/* Right Side - Story */}
              <div className="space-y-6">
                <p className="text-gray-300 leading-relaxed text-lg">
                  In the mystical realm of Wesimare, ancient prophecies speak of a hero 
                  destined to restore balance between light and darkness. As the chosen one, 
                  you must navigate treacherous landscapes, forge alliances with legendary beings, 
                  and master the arcane arts to prevent the realm's descent into eternal shadow.
                </p>
                <p className="text-gray-300 leading-relaxed text-lg">
                  <span className="font-display font-bold text-xl text-white">Eithria</span> is a{' '}
                  <span className="text-accent font-semibold">third-person action-adventure RPG</span>{' '}
                  that combines dynamic combat with strategic decision-making in a "Living World", 
                  allowing you to approach challenges with cunning, stealth, or force. Every choice, 
                  from mercy to destruction, shapes your evolution and the future of an ever-shifting 
                  world inspired by timeless myths and legends.
                </p>
              </div>
            </div>

            {/* Wishlist CTA */}
            <div className="text-center">
              <a
                href="https://store.steampowered.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-10 py-4 bg-accent hover:bg-accent-hover text-white rounded-lg font-bold text-lg transition-all duration-300 glow-red hover:glow-red-strong"
              >
                Wishlist on Steam
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-center mb-16">
            Key <span className="text-accent">Features</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Dynamic Combat',
                description: 'Master a fluid combat system that rewards skill and strategy',
                icon: '⚔️',
              },
              {
                title: 'Living World',
                description: 'Your choices shape the world and its inhabitants in meaningful ways',
                icon: '🌍',
              },
              {
                title: 'Epic Story',
                description: 'Uncover ancient secrets and forge your own legend',
                icon: '📖',
              },
              {
                title: 'Arcane Magic',
                description: 'Wield powerful spells and mystical abilities',
                icon: '✨',
              },
              {
                title: 'Stunning Visuals',
                description: 'Explore breathtaking environments brought to life',
                icon: '🎨',
              },
              {
                title: 'Rich Lore',
                description: 'Dive deep into a world inspired by timeless myths',
                icon: '📜',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-black border border-gray-900 rounded-xl p-8 hover:border-accent transition-all group"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform inline-block">
                  {feature.icon}
                </div>
                <h3 className="font-display text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-b from-black to-secondary">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Ready to Begin Your Journey?
            </h2>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              Join the adventure and be among the first to experience Eithria: The Tale of Wesimare
            </p>
            <a
              href="https://store.steampowered.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-12 py-5 bg-accent hover:bg-accent-hover text-white rounded-lg font-bold text-xl transition-all duration-300 glow-red hover:glow-red-strong hover:scale-105 transform"
            >
              Wishlist Now
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;