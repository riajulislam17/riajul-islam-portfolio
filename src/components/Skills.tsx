import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import { skillCategories, additionalSkills } from '@/utils/constants';

const Skills = () => {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="skills" className="py-12 md:py-20 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-0 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-violet-500/10 rounded-full blur-3xl" />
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
              My Expertise
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2"
            >
              Skills & Technologies
            </motion.h2>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <AnimatedSection key={category.title} delay={categoryIndex * 0.1}>
              <motion.div
                className="glass-effect p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl h-full"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                  <div className={`h-1 w-8 sm:w-12 bg-gradient-to-r ${category.gradient} rounded-full`} />
                  <h3 className="text-xl sm:text-2xl font-bold text-white">{category.title}</h3>
                </div>

                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 md:gap-4"
                >
                  {category.skills.map((skill, index) => {
                    const Icon = skill.icon;
                    return (
                      <motion.div
                        key={skill.name}
                        variants={itemVariants}
                        whileHover={{
                          scale: 1.1,
                          rotate: [0, -5, 5, 0],
                          transition: { duration: 0.3 },
                        }}
                        className="group relative"
                      >
                        <motion.div
                          className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-lg sm:rounded-xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 hover:border-white/30 transition-all cursor-pointer"
                          whileHover={{
                            boxShadow: `0 10px 30px ${skill.color}40`,
                          }}
                        >
                          <motion.div
                            animate={{
                              y: [0, -5, 0],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: index * 0.1,
                            }}
                          >
                            <Icon
                              className="text-3xl sm:text-4xl md:text-5xl mb-1.5 sm:mb-2 transition-colors"
                              style={{ color: skill.color }}
                            />
                          </motion.div>
                          <span className="text-xs sm:text-sm font-medium text-gray-300 group-hover:text-white transition-colors text-center">
                            {skill.name}
                          </span>

                          {/* Hover Glow Effect */}
                          <motion.div
                            className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                            style={{
                              background: `radial-gradient(circle at center, ${skill.color}20, transparent)`,
                            }}
                          />
                        </motion.div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Additional Skills/Technologies Text */}
        <AnimatedSection delay={0.4}>
          <motion.div
            className="mt-8 sm:mt-10 md:mt-12 text-center glass-effect p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
              Additional Experience
            </h3>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
              {additionalSkills.map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.1 }}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-purple-600/20 to-violet-600/20 border border-purple-500/30 rounded-full text-gray-300 font-medium text-xs sm:text-sm md:text-base"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Skills;
