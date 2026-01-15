import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, User, Tag, ChevronLeft, ChevronRight } from 'lucide-react';
import { getBlogPostById, getRelatedPosts } from './data/BlogData';

const BlogPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const post = id ? getBlogPostById(id) : undefined;
  const relatedPosts = id ? getRelatedPosts(id, 2) : [];

  if (!post) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Blog Post Not Found</h1>
          <Link to="/devblog" className="text-accent hover:text-accent-hover">
            ← Back to Dev Blog
          </Link>
        </div>
      </div>
    );
  }

  const currentIndex = relatedPosts.length > 0 ? 
    relatedPosts.findIndex(p => p.id === id) : -1;
  const previousPost = currentIndex > 0 ? relatedPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < relatedPosts.length - 1 ? relatedPosts[currentIndex + 1] : null;

  return (
    <div className="pt-16 bg-black">
      {/* Hero Image */}
      <div className="relative h-[60vh] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 -mt-40 relative z-10">
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Back Button */}
          <Link
            to="/devblog"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Dev Blog
          </Link>

          {/* Title & Meta */}
          <div className="bg-secondary border border-gray-900 rounded-2xl p-8 md:p-12 mb-8">
            <div className="flex flex-wrap gap-4 mb-6">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
              {post.title}
            </h1>

            <div className="flex flex-wrap gap-6 text-gray-400">
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} />
                <span>{post.readTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <User size={18} />
                <span>{post.author.name}</span>
              </div>
            </div>

            {/* Author Card */}
            <div className="flex items-center gap-4 mt-8 pt-8 border-t border-gray-800">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <p className="font-bold text-lg">{post.author.name}</p>
                <p className="text-gray-400">{post.author.role}</p>
              </div>
            </div>
          </div>

          {/* Article Content */}
          <div className="bg-secondary border border-gray-900 rounded-2xl p-8 md:p-12 mb-8">
            {/* Intro */}
            <p className="text-xl text-gray-300 leading-relaxed mb-12">
              {post.content.intro}
            </p>

            {/* Sections */}
            {post.content.sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="mb-12 last:mb-0"
              >
                <h2 className="font-display text-3xl font-bold mb-6">
                  {section.heading}
                </h2>

                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  {section.text}
                </p>

                {/* Image */}
                {section.image && (
                  <div className="rounded-xl overflow-hidden mb-6">
                    <img
                      src={section.image}
                      alt={section.heading}
                      className="w-full h-auto"
                    />
                  </div>
                )}

                {/* Video */}
                {section.videoUrl && (
                  <div className="aspect-video rounded-xl overflow-hidden mb-6 bg-gray-900">
                    <iframe
                      src={section.videoUrl}
                      title={section.heading}
                      className="w-full h-full"
                      allowFullScreen
                    />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Navigation - Previous/Next Post */}
          <div className="bg-secondary border border-gray-900 rounded-2xl p-8 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Previous Post */}
              {relatedPosts[0] && (
                <Link
                  to={`/devblog/${relatedPosts[0].id}`}
                  className="flex items-center gap-4 p-4 bg-black rounded-xl hover:bg-gray-900 transition-all group"
                >
                  <ChevronLeft className="text-accent group-hover:scale-110 transition-transform" size={24} />
                  <div className="flex-1">
                    <p className="text-sm text-gray-500 mb-1">Previous Post</p>
                    <p className="font-bold group-hover:text-accent transition-colors line-clamp-1">
                      {relatedPosts[0].title}
                    </p>
                  </div>
                </Link>
              )}

              {/* Next Post */}
              {relatedPosts[1] && (
                <Link
                  to={`/devblog/${relatedPosts[1].id}`}
                  className="flex items-center gap-4 p-4 bg-black rounded-xl hover:bg-gray-900 transition-all group md:ml-auto"
                >
                  <div className="flex-1 text-right">
                    <p className="text-sm text-gray-500 mb-1">Next Post</p>
                    <p className="font-bold group-hover:text-accent transition-colors line-clamp-1">
                      {relatedPosts[1].title}
                    </p>
                  </div>
                  <ChevronRight className="text-accent group-hover:scale-110 transition-transform" size={24} />
                </Link>
              )}
            </div>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div className="mb-16">
              <h2 className="font-display text-3xl font-bold mb-8">More Dev Updates</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <Link
                    key={relatedPost.id}
                    to={`/devblog/${relatedPost.id}`}
                    className="bg-secondary border border-gray-900 rounded-xl overflow-hidden hover:border-accent transition-all group"
                  >
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={relatedPost.image}
                        alt={relatedPost.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm text-accent font-semibold">{relatedPost.date}</span>
                        <span className="text-sm text-gray-500">{relatedPost.readTime}</span>
                      </div>
                      <h3 className="font-display text-xl font-bold group-hover:text-accent transition-colors">
                        {relatedPost.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="bg-gradient-to-r from-gray-900 to-secondary rounded-2xl p-8 text-center border border-gray-800">
            <h3 className="font-display text-2xl font-bold mb-4">
              Stay Updated on Development
            </h3>
            <p className="text-gray-400 mb-6">
              Subscribe to our newsletter for the latest dev blogs and exclusive content.
            </p>
            <a
              href="#newsletter"
              className="inline-block px-8 py-3 bg-accent hover:bg-accent-hover text-white rounded-lg font-bold transition-all"
            >
              Join Email List
            </a>
          </div>
        </motion.article>
      </div>
    </div>
  );
};

export default BlogPost;