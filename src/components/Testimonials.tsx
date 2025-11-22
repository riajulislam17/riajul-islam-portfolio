import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import AnimatedSection from './AnimatedSection';
import { testimonials } from '@/utils/constants';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextTestimonial = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-12 md:py-20 relative overflow-hidden">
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
              What People Say
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2"
            >
              Testimonials
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 mt-3 md:mt-4 max-w-2xl mx-auto text-sm sm:text-base"
            >
              Feedback from colleagues and clients I&apos;ve had the pleasure to work with
            </motion.p>
          </div>
        </AnimatedSection>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <AnimatedSection delay={0.2}>
            <motion.div
              className="glass-effect p-6 sm:p-8 md:p-12 rounded-xl md:rounded-2xl relative"
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
            >
              {/* Quote Icon */}
              <motion.div
                className="absolute top-4 sm:top-6 md:top-8 left-4 sm:left-6 md:left-8 text-purple-500/20"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <FaQuoteLeft className="text-4xl sm:text-5xl md:text-6xl" />
              </motion.div>

              {/* Content */}
              <div className="relative z-10 pt-8 sm:pt-10 md:pt-12">
                {/* Stars */}
                <div className="flex gap-1 mb-4 sm:mb-6 justify-center">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <FaStar
                        className={`text-lg sm:text-xl ${
                          i < currentTestimonial.rating
                            ? 'text-yellow-400'
                            : 'text-gray-600'
                        }`}
                      />
                    </motion.div>
                  ))}
                </div>

                {/* Testimonial Text */}
                <motion.p
                  className="text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed text-center mb-6 sm:mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  &ldquo;{currentTestimonial.content}&rdquo;
                </motion.p>

                {/* Author Info */}
                <motion.div
                  className="flex flex-col items-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  {/* Avatar Placeholder */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center mb-3 sm:mb-4">
                    <span className="text-white font-bold text-lg sm:text-xl">
                      {currentTestimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>

                  <h4 className="text-white font-semibold text-base sm:text-lg">
                    {currentTestimonial.name}
                  </h4>
                  <p className="text-purple-400 text-sm sm:text-base">
                    {currentTestimonial.role}
                  </p>
                  <p className="text-gray-500 text-xs sm:text-sm">
                    {currentTestimonial.company}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </AnimatedSection>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-6 sm:mt-8">
            {/* Previous Button */}
            <motion.button
              onClick={prevTestimonial}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full glass-effect flex items-center justify-center text-gray-400 hover:text-white hover:border-purple-500/50 transition-all cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Previous testimonial"
            >
              <FaChevronLeft className="text-sm sm:text-base" />
            </motion.button>

            {/* Dots */}
            <div className="flex gap-2 sm:gap-3">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all cursor-pointer ${
                    index === currentIndex
                      ? 'bg-purple-500 w-6 sm:w-8'
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Next Button */}
            <motion.button
              onClick={nextTestimonial}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full glass-effect flex items-center justify-center text-gray-400 hover:text-white hover:border-purple-500/50 transition-all cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Next testimonial"
            >
              <FaChevronRight className="text-sm sm:text-base" />
            </motion.button>
          </div>

          {/* Auto-play indicator */}
          <motion.p
            className="text-center text-gray-500 text-xs sm:text-sm mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {isAutoPlaying ? 'Auto-playing' : 'Paused'} &bull; {currentIndex + 1} of {testimonials.length}
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
