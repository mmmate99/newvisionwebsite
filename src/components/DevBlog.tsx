import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { blogPosts } from './data/BlogData';

const DevBlog: React.FC = () => {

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
              Dev <span className="text-accent">Blog</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Follow our journey as we create Eithria. Get behind-the-scenes insights, 
              development updates, and exclusive previews of upcoming features.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-secondary border border-gray-900 rounded-xl overflow-hidden hover:border-accent transition-all group"
              >
                <Link to={`/devblog/${post.id}`}>
                  {/* Image */}
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-accent font-semibold">{post.date}</span>
                      <span className="text-sm text-gray-500">{post.readTime}</span>
                    </div>

                    <h2 className="font-display text-2xl font-bold mb-3 group-hover:text-accent transition-colors">
                      {post.title}
                    </h2>

                    <p className="text-gray-400 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="text-accent hover:text-accent-hover font-semibold flex items-center gap-2 group-hover:gap-4 transition-all">
                      Read More
                      <span>→</span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <button className="px-8 py-3 border-2 border-gray-800 hover:border-accent text-white rounded-lg font-semibold transition-all hover:bg-accent/10">
              View More Posts
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-gradient-to-b from-black to-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center bg-black border border-gray-900 rounded-2xl p-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Never Miss an <span className="text-accent">Update</span>
            </h2>
            <p className="text-gray-400 mb-8">
              Subscribe to our newsletter to get the latest dev blogs, announcements, and exclusive content 
              delivered straight to your inbox.
            </p>
            <a
              href="#newsletter"
              className="inline-block px-10 py-4 bg-accent hover:bg-accent-hover text-white rounded-lg font-bold text-lg transition-all duration-300 glow-red hover:glow-red-strong"
            >
              Join Email List
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default DevBlog;