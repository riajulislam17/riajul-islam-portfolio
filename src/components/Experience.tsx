import { motion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';
import AnimatedSection from './AnimatedSection';
import { experiences } from '@/utils/constants';
import { FaBriefcase, FaCheckCircle } from 'react-icons/fa';

const Experience = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Animated timeline line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const timelineVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="experience" className="py-12 md:py-20 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-purple-500/10 rounded-full blur-3xl" />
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
              Career Journey
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2"
            >
              Work Experience
            </motion.h2>
          </div>
        </AnimatedSection>

        <motion.div
          ref={containerRef}
          variants={timelineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative"
        >
          {/* Mobile Timeline Line */}
          <div className="md:hidden absolute left-4 sm:left-6 top-0 h-full w-0.5">
            <div className="absolute inset-0 bg-gray-700/30 rounded-full" />
            <motion.div
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-purple-500 via-violet-500 to-blue-500 rounded-full origin-top"
              style={{ scaleY, height: '100%' }}
            />
          </div>

          {/* Desktop Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1">
            <div className="absolute inset-0 bg-gray-700/30 rounded-full" />
            <motion.div
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-purple-500 via-violet-500 to-blue-500 rounded-full origin-top"
              style={{ scaleY, height: '100%' }}
            />
          </div>

          <div className="space-y-8 md:space-y-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={exp.id}
                  variants={itemVariants}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Mobile Timeline Dot */}
                  <motion.div
                    className="md:hidden absolute left-4 sm:left-6 transform -translate-x-1/2 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center z-10"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      type: 'spring',
                      stiffness: 200,
                      damping: 15,
                      delay: index * 0.1,
                    }}
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-purple-600 to-violet-600 rounded-full flex items-center justify-center border-2 border-gray-900">
                      <FaBriefcase className="text-white text-sm sm:text-base" />
                    </div>
                  </motion.div>

                  {/* Desktop Timeline Dot */}
                  <motion.div
                    className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 lg:w-16 lg:h-16 items-center justify-center"
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      type: 'spring',
                      stiffness: 200,
                      damping: 15,
                      delay: index * 0.2,
                    }}
                    whileHover={{ scale: 1.2, rotate: 180 }}
                  >
                    <motion.div
                      className="w-12 h-12 lg:w-16 lg:h-16 bg-gradient-to-br from-purple-600 to-violet-600 rounded-full flex items-center justify-center border-4 border-gray-900"
                      animate={{
                        boxShadow: [
                          '0 0 20px rgba(139, 92, 246, 0.3)',
                          '0 0 40px rgba(139, 92, 246, 0.6)',
                          '0 0 20px rgba(139, 92, 246, 0.3)',
                        ],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      <FaBriefcase className="text-white text-lg lg:text-2xl" />
                    </motion.div>
                  </motion.div>

                  {/* Content Card */}
                  <motion.div
                    className={`w-full pl-10 sm:pl-14 md:pl-0 md:w-[calc(50%-3rem)] lg:md:w-[calc(50%-4rem)] ${
                      isEven ? 'md:text-right' : ''
                    }`}
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <motion.div
                      className="glass-effect p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-all"
                      whileHover={{
                        boxShadow: '0 20px 40px rgba(139, 92, 246, 0.2)',
                      }}
                    >
                      {/* Header */}
                      <div className="mb-3 md:mb-4">
                        <div className={`flex flex-wrap items-center gap-2 mb-2 ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
                          <motion.span
                            className="px-2 py-0.5 sm:px-3 sm:py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-400 text-xs font-semibold"
                            whileHover={{ scale: 1.1 }}
                          >
                            {exp.type}
                          </motion.span>
                          <span className="text-gray-400 text-xs sm:text-sm">{exp.period}</span>
                        </div>
                        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1">
                          {exp.role}
                        </h3>
                        <p className="text-purple-400 font-semibold text-sm sm:text-base md:text-lg">
                          {exp.company}
                        </p>
                      </div>

                      {/* Achievements */}
                      <ul className={`space-y-2 md:space-y-3 mb-4 md:mb-6 ${isEven ? 'md:text-right' : ''}`}>
                        {exp.achievements.map((achievement, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: isEven ? 20 : -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 + index * 0.2 }}
                            className={`flex ${
                              isEven ? 'md:flex-row-reverse' : ''
                            } items-start gap-2 md:gap-3 text-gray-300 text-sm md:text-base`}
                          >
                            <motion.div
                              whileHover={{ scale: 1.2, rotate: 360 }}
                              transition={{ duration: 0.3 }}
                            >
                              <FaCheckCircle className="text-green-400 mt-0.5 md:mt-1 flex-shrink-0 text-sm md:text-base" />
                            </motion.div>
                            <span>{achievement}</span>
                          </motion.li>
                        ))}
                      </ul>

                      {/* Technologies */}
                      <div className={`flex flex-wrap gap-1.5 sm:gap-2 ${isEven ? 'md:justify-end' : ''}`}>
                        {exp.technologies.map((tech, i) => (
                          <motion.span
                            key={tech}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05 + index * 0.2 }}
                            whileHover={{ scale: 1.1, y: -5 }}
                            className="px-2 py-0.5 sm:px-3 sm:py-1 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-full text-blue-300 text-xs sm:text-sm font-medium"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  </motion.div>

                  {/* Spacer for the other side */}
                  <div className="hidden md:block w-[calc(50%-3rem)] lg:w-[calc(50%-4rem)]" />
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Summary */}
        <AnimatedSection delay={0.5}>
          <motion.div
            className="mt-10 md:mt-16 text-center glass-effect p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl"
            whileHover={{ scale: 1.02 }}
          >
            <motion.div
              className="inline-block text-4xl sm:text-5xl md:text-6xl mb-3 md:mb-4"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              🚀
            </motion.div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold gradient-text mb-2 md:mb-4">
              3.5+ Years of Professional Experience
            </h3>
            <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
              From intern to software engineer, I&apos;ve consistently delivered high-impact solutions
              including e-commerce platforms, POS systems, real-time chat applications, and more.
            </p>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Experience;
