import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import { profile, statistics, education, achievements } from '@/utils/constants';
import { useEffect, useState } from 'react';

// Color mapping for achievements
const colorMap: Record<string, { bg: string; border: string }> = {
  purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/30' },
  violet: { bg: 'bg-violet-500/10', border: 'border-violet-500/30' },
  blue: { bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
  green: { bg: 'bg-green-500/10', border: 'border-green-500/30' },
  orange: { bg: 'bg-orange-500/10', border: 'border-orange-500/30' },
};

const About = () => {
  const [counts, setCounts] = useState<{ [key: number]: number }>({});

  useEffect(() => {
    statistics.forEach((stat, index) => {
      const targetValue = parseFloat(stat.value);
      if (isNaN(targetValue)) return;

      let currentValue = 0;
      const increment = targetValue / 50;
      const interval = setInterval(() => {
        currentValue += increment;
        if (currentValue >= targetValue) {
          currentValue = targetValue;
          clearInterval(interval);
        }
        setCounts((prev) => ({ ...prev, [index]: currentValue }));
      }, 30);

      return () => clearInterval(interval);
    });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="about" className="py-12 md:py-20 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-8 md:mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-purple-400 font-semibold text-base md:text-lg"
            >
              About Me
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2"
            >
              Who I Am
            </motion.h2>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6 md:gap-12 items-center mb-10 md:mb-16">
          {/* Profile Description */}
          <AnimatedSection>
            <div className="space-y-4 md:space-y-6">
              <motion.div
                className="glass-effect p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 md:mb-4">
                  Professional Profile
                </h3>
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base md:text-lg">
                  {profile.summary}
                </p>
              </motion.div>

              <motion.div
                className="glass-effect p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 md:mb-4">
                  Education
                </h3>
                <div className="space-y-1 sm:space-y-2">
                  <p className="text-purple-400 font-semibold text-base sm:text-lg">
                    {education.degree}
                  </p>
                  <p className="text-gray-300 text-sm sm:text-base">
                    {education.institution}
                  </p>
                  <p className="text-gray-400 text-sm sm:text-base">
                    CGPA: {education.cgpa} | Graduated: {education.year}
                  </p>
                </div>
              </motion.div>
            </div>
          </AnimatedSection>

          {/* Statistics Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6"
          >
            {statistics.map((stat, index) => {
              const numericValue = parseFloat(stat.value);
              const isPercentage = stat.value.includes('%');
              const hasPlus = stat.value.includes('+');

              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: '0 10px 40px rgba(139, 92, 246, 0.3)',
                  }}
                  className="glass-effect p-3 sm:p-4 md:p-6 rounded-xl md:rounded-2xl text-center relative overflow-hidden group"
                >
                  {/* Animated Background Gradient */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-violet-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={false}
                  />

                  <div className="relative z-10">
                    <motion.div
                      className="text-3xl sm:text-4xl md:text-5xl mb-2 md:mb-3"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {stat.icon}
                    </motion.div>
                    <motion.div
                      className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-1 md:mb-2"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, type: 'spring' }}
                    >
                      {!isNaN(numericValue)
                        ? `${counts[index]?.toFixed(isPercentage ? 0 : 1) || 0}${isPercentage ? '%' : ''}${hasPlus ? '+' : ''}`
                        : stat.value}
                    </motion.div>
                    <p className="text-gray-400 font-medium text-xs sm:text-sm md:text-base">{stat.label}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Key Achievements */}
        <AnimatedSection delay={0.3}>
          <div className="glass-effect p-4 sm:p-6 md:p-8 lg:p-12 rounded-xl md:rounded-2xl">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-4 sm:mb-6 md:mb-8 text-center">
              Key Achievements
            </h3>
            <div className={`grid gap-3 sm:gap-4 md:gap-6 ${achievements.length <= 3 ? 'sm:grid-cols-2 md:grid-cols-3' : 'grid-cols-2 lg:grid-cols-4'}`}>
              {achievements.map((achievement, index) => {
                const colors = colorMap[achievement.color] || colorMap.purple;
                return (
                  <motion.div
                    key={index}
                    whileHover={{ y: -10 }}
                    className={`text-center p-3 sm:p-4 md:p-6 rounded-lg md:rounded-xl ${colors.bg} border ${colors.border}`}
                  >
                    <div className="text-2xl sm:text-3xl md:text-4xl mb-2 md:mb-3">{achievement.icon}</div>
                    <h4 className="text-sm sm:text-base md:text-xl font-bold text-white mb-1 md:mb-2">
                      {achievement.title}
                    </h4>
                    <p className="text-gray-400 text-xs sm:text-sm md:text-base">
                      {achievement.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default About;
