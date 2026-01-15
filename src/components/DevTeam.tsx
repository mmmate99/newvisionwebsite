import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

const DevTeam: React.FC = () => {
  const teamMembers = [
    {
      name: 'Alex Morgan',
      role: 'Creative Director & Lead Designer',
      bio: 'Visionary behind Eithria\'s world and narrative. 10+ years in game design.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
      social: {
        twitter: '#',
        linkedin: '#',
        github: '#',
      },
    },
    {
      name: 'Sarah Chen',
      role: 'Lead Programmer',
      bio: 'Technical wizard specializing in gameplay systems and engine optimization.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400',
      social: {
        twitter: '#',
        linkedin: '#',
        github: '#',
      },
    },
    {
      name: 'Marcus Rivera',
      role: 'Art Director',
      bio: 'Master of visual storytelling, bringing Wesimare to life through stunning artwork.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400',
      social: {
        twitter: '#',
        linkedin: '#',
      },
    },
    {
      name: 'Emma Wilson',
      role: 'Lead Writer',
      bio: 'Crafting the epic tales and deep lore that make Eithria\'s world come alive.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400',
      social: {
        twitter: '#',
        linkedin: '#',
      },
    },
    {
      name: 'David Park',
      role: 'Sound Designer',
      bio: 'Creating the immersive soundscapes and epic music of Eithria.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400',
      social: {
        twitter: '#',
        linkedin: '#',
      },
    },
    {
      name: 'Lisa Anderson',
      role: 'Community Manager',
      bio: 'Your connection to the team. Building and nurturing our amazing community.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400',
      social: {
        twitter: '#',
        linkedin: '#',
        email: 'mailto:community@newvisioncollective.com',
      },
    },
  ];

  const studioValues = [
    {
      title: 'Player-Focused',
      description: 'Every decision we make prioritizes the player experience.',
      icon: '🎮',
    },
    {
      title: 'Creative Excellence',
      description: 'We push boundaries to create something truly unique.',
      icon: '🎨',
    },
    {
      title: 'Transparent Development',
      description: 'We share our journey openly with our community.',
      icon: '💬',
    },
    {
      title: 'Passion-Driven',
      description: 'We pour our hearts into every aspect of game creation.',
      icon: '❤️',
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-secondary to-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">
              Meet the <span className="text-accent">Team</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              We're a passionate indie studio dedicated to creating immersive gaming experiences. 
              Meet the talented individuals bringing Eithria to life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Studio Introduction */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-secondary border border-gray-900 rounded-2xl p-8 md:p-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-accent rounded-lg flex items-center justify-center font-bold text-2xl">
                  NV
                </div>
                <div>
                  <h2 className="font-display text-3xl font-bold">New Vision Collective</h2>
                  <p className="text-accent text-lg">Bold games, adventurous spirits</p>
                </div>
              </div>

              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Founded in 2024, New Vision Collective is an independent game studio with a mission 
                to create memorable gaming experiences that push the boundaries of storytelling and gameplay. 
                Our debut title, <span className="font-display font-bold text-white">Eithria: The Tale of Wesimare</span>, 
                represents years of passion and dedication.
              </p>

              <p className="text-gray-300 text-lg leading-relaxed">
                We believe in transparency, community engagement, and creating games that resonate on 
                a deeper level. Every member of our team brings unique expertise and a shared love 
                for crafting worlds players want to get lost in.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Studio Values */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-center mb-16">
            Our <span className="text-accent">Values</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {studioValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-black border border-gray-900 rounded-xl p-6 text-center hover:border-accent transition-all"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="font-display text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-center mb-16">
            The <span className="text-accent">People</span> Behind Eithria
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-secondary border border-gray-900 rounded-xl overflow-hidden hover:border-accent transition-all group"
              >
                {/* Image */}
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold mb-1">{member.name}</h3>
                  <p className="text-accent font-semibold mb-4">{member.role}</p>
                  <p className="text-gray-400 mb-6">{member.bio}</p>

                  {/* Social Links */}
                  <div className="flex gap-3">
                    {member.social.twitter && (
                      <a
                        href={member.social.twitter}
                        className="p-2 bg-black rounded-lg text-gray-400 hover:text-white hover:bg-gray-900 transition-all"
                        aria-label="Twitter"
                      >
                        <Twitter size={18} />
                      </a>
                    )}
                    {member.social.linkedin && (
                      <a
                        href={member.social.linkedin}
                        className="p-2 bg-black rounded-lg text-gray-400 hover:text-white hover:bg-gray-900 transition-all"
                        aria-label="LinkedIn"
                      >
                        <Linkedin size={18} />
                      </a>
                    )}
                    {member.social.github && (
                      <a
                        href={member.social.github}
                        className="p-2 bg-black rounded-lg text-gray-400 hover:text-white hover:bg-gray-900 transition-all"
                        aria-label="GitHub"
                      >
                        <Github size={18} />
                      </a>
                    )}
                    {member.social.email && (
                      <a
                        href={member.social.email}
                        className="p-2 bg-black rounded-lg text-gray-400 hover:text-white hover:bg-gray-900 transition-all"
                        aria-label="Email"
                      >
                        <Mail size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      <section className="py-20 bg-gradient-to-b from-secondary to-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Want to Join <span className="text-accent">Our Team</span>?
            </h2>
            <p className="text-xl text-gray-400 mb-10">
              We're always looking for talented, passionate individuals to help us create 
              amazing gaming experiences. Check out our open positions or get in touch!
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="mailto:careers@newvisioncollective.com"
                className="px-10 py-4 bg-accent hover:bg-accent-hover text-white rounded-lg font-bold text-lg transition-all duration-300 glow-red hover:glow-red-strong"
              >
                View Open Positions
              </a>
              <a
                href="mailto:hello@newvisioncollective.com"
                className="px-10 py-4 border-2 border-gray-700 hover:border-accent text-white rounded-lg font-bold text-lg transition-all duration-300 hover:bg-accent/10"
              >
                Get in Touch
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default DevTeam;