import { motion } from 'framer-motion';
import { useState, useMemo } from 'react';
import AnimatedSection from './AnimatedSection';
import { blogPosts } from '@/utils/constants';
import { FaClock, FaCalendarAlt, FaArrowRight, FaBookOpen } from 'react-icons/fa';

// Category color mapping
const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  'Web Development': { bg: 'bg-purple-500/20', text: 'text-purple-300', border: 'border-purple-500/30' },
  'Backend': { bg: 'bg-blue-500/20', text: 'text-blue-300', border: 'border-blue-500/30' },
  'Open Source': { bg: 'bg-green-500/20', text: 'text-green-300', border: 'border-green-500/30' },
  'React': { bg: 'bg-cyan-500/20', text: 'text-cyan-300', border: 'border-cyan-500/30' },
  'Case Study': { bg: 'bg-orange-500/20', text: 'text-orange-300', border: 'border-orange-500/30' },
  'TypeScript': { bg: 'bg-blue-600/20', text: 'text-blue-300', border: 'border-blue-600/30' },
};

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [showAll, setShowAll] = useState(false);

  // Get unique categories
  const categories = useMemo(() => {
    const cats = new Set(blogPosts.map(post => post.category));
    return ['All', ...Array.from(cats)];
  }, []);

  // Filter posts
  const filteredPosts = useMemo(() => {
    const posts = activeCategory === 'All'
      ? blogPosts
      : blogPosts.filter(post => post.category === activeCategory);

    return showAll ? posts : posts.slice(0, 3);
  }, [activeCategory, showAll]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <section id="blog" className="py-12 md:py-20 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 right-0 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-violet-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-8 md:mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-purple-400 font-semibold text-base md:text-lg"
            >
              Knowledge Sharing
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2"
            >
              Blog & Articles
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 mt-3 md:mt-4 max-w-2xl mx-auto text-sm sm:text-base"
            >
              Sharing insights, tutorials, and experiences from my journey as a frontend developer
            </motion.p>
          </div>
        </AnimatedSection>

        {/* Category Filter */}
        <AnimatedSection delay={0.2}>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 md:mb-12">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  setShowAll(false);
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-medium text-xs sm:text-sm transition-all duration-300 cursor-pointer ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-purple-600 to-violet-600 text-white shadow-lg shadow-purple-500/30'
                    : 'glass-effect text-gray-300 hover:text-white border border-purple-500/20 hover:border-purple-500/50'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </AnimatedSection>

        {/* Blog Posts Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {filteredPosts.map((post, index) => {
            const colors = categoryColors[post.category] || categoryColors['Web Development'];

            return (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass-effect rounded-xl md:rounded-2xl overflow-hidden group cursor-pointer"
              >
                {/* Card Header with Category */}
                <div className={`p-4 sm:p-6 ${colors.bg} border-b ${colors.border}`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${colors.bg} ${colors.text} border ${colors.border}`}>
                      {post.category}
                    </span>
                    {post.featured && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="px-2 py-0.5 bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 rounded-full text-xs"
                      >
                        Featured
                      </motion.span>
                    )}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-purple-300 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                </div>

                {/* Card Body */}
                <div className="p-4 sm:p-6">
                  <p className="text-gray-400 text-sm sm:text-base mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-xs text-gray-400"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Meta Info */}
                  <div className="flex items-center justify-between text-gray-500 text-xs sm:text-sm">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <span className="flex items-center gap-1">
                        <FaCalendarAlt className="text-purple-400" />
                        {formatDate(post.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <FaClock className="text-purple-400" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>

                  {/* Read More Link */}
                  <motion.div
                    className="mt-4 pt-4 border-t border-white/10 flex items-center gap-2 text-purple-400 font-medium text-sm group-hover:text-purple-300"
                    whileHover={{ x: 5 }}
                  >
                    <FaBookOpen />
                    Read Article
                    <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                  </motion.div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Show More / Less Button */}
        {blogPosts.filter(p => activeCategory === 'All' || p.category === activeCategory).length > 3 && (
          <AnimatedSection delay={0.4}>
            <div className="text-center mt-8 sm:mt-10">
              <motion.button
                onClick={() => setShowAll(!showAll)}
                className="px-6 sm:px-8 py-3 sm:py-4 glass-effect border border-purple-500/30 rounded-full text-white font-semibold hover:border-purple-500/50 hover:bg-purple-500/10 transition-all text-sm sm:text-base cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {showAll ? 'Show Less' : 'View All Articles'}
              </motion.button>
            </div>
          </AnimatedSection>
        )}

        {/* Coming Soon Note */}
        <AnimatedSection delay={0.5}>
          <motion.div
            className="mt-10 sm:mt-12 text-center glass-effect p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl"
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center justify-center gap-2 mb-3">
              <FaBookOpen className="text-purple-400 text-xl sm:text-2xl" />
              <h3 className="text-lg sm:text-xl font-bold text-white">
                More Content Coming Soon
              </h3>
            </div>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto">
              I&apos;m actively writing about frontend development, React patterns, and my experiences
              building production applications. Stay tuned for more articles!
            </p>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Blog;
