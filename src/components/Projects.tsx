import { motion, useMotionValue, useTransform } from 'framer-motion';
import AnimatedSection from './AnimatedSection';
import ProjectModal from './ProjectModal';
import { projects } from '@/utils/constants';
import { Project } from '@/utils/types';
import { FaExternalLinkAlt, FaNpm, FaGithub, FaBookOpen } from 'react-icons/fa';
import { useState, useMemo } from 'react';

interface ProjectCardProps {
  project: typeof projects[0];
  index: number;
  onViewCaseStudy: (project: Project) => void;
}

// Extract unique project types for filter
const getProjectTypes = () => {
  const types = new Set(projects.map(p => p.type));
  return ['All', ...Array.from(types)];
};

const ProjectCard = ({ project, index, onViewCaseStudy }: ProjectCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      className="h-full"
      style={{ perspective: 1000 }}
      layout
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
        }}
        className="glass-effect p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-all h-full flex flex-col relative overflow-hidden group"
      >
        {/* Animated Gradient Background */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full">
          {/* Header */}
          <div className="mb-4">
            <div className="flex items-start justify-between mb-3">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-3xl sm:text-4xl md:text-5xl"
              >
                {project.type === 'Open Source' ? '📦' : '🚀'}
              </motion.div>
              <motion.span
                whileHover={{ scale: 1.1 }}
                className={`px-3 py-1 bg-gradient-to-r ${project.gradient} bg-opacity-20 border border-opacity-30 rounded-full text-sm font-semibold`}
              >
                {project.type}
              </motion.span>
            </div>

            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2">
              {project.title}
            </h3>
            <p className="text-purple-400 font-semibold mb-2 sm:mb-3 text-sm sm:text-base">
              {project.subtitle}
            </p>
            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              {project.description}
            </p>
          </div>

          {/* Features */}
          <div className="mb-6">
            <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-purple-500 rounded-full" />
              Key Features
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.features.map((feature, i) => (
                <motion.li
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-gray-400 text-sm flex items-center gap-2"
                >
                  <span className="text-green-400">✓</span>
                  {feature}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div className="mb-6 flex-grow">
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="px-3 py-1 bg-blue-600/20 border border-blue-500/30 rounded-full text-blue-300 text-xs font-medium"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-2 sm:gap-3 mt-auto">
            {project.caseStudy && (
              <motion.button
                onClick={() => onViewCaseStudy(project)}
                className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-purple-600 to-violet-600 rounded-lg text-white font-medium text-xs sm:text-sm hover:shadow-lg hover:shadow-purple-500/50 transition-all cursor-pointer min-h-[40px]"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaBookOpen />
                <span className="hidden xs:inline">Case Study</span>
                <span className="xs:hidden">Details</span>
              </motion.button>
            )}
            {project.liveUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 border border-purple-500/30 rounded-lg text-purple-300 font-medium text-xs sm:text-sm hover:bg-purple-500/10 transition-all min-h-[40px]"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaExternalLinkAlt />
                <span className="hidden sm:inline">Live Demo</span>
                <span className="sm:hidden">Live</span>
              </motion.a>
            )}
            {project.npmUrl && (
              <motion.a
                href={project.npmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-red-600/20 border border-red-500/30 rounded-lg text-red-300 font-medium text-xs sm:text-sm hover:bg-red-600/30 transition-all min-h-[40px]"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaNpm />
                NPM
              </motion.a>
            )}
            {project.demoUrl && (
              <motion.a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 border border-purple-500/30 rounded-lg text-purple-300 font-medium text-xs sm:text-sm hover:bg-purple-500/10 transition-all min-h-[40px]"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaGithub />
                Demo
              </motion.a>
            )}
          </div>
        </div>

        {/* Shine Effect */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
          style={{
            background:
              'linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)',
          }}
          animate={{
            x: ['-100%', '200%'],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatDelay: 2,
          }}
        />
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const projectTypes = useMemo(() => getProjectTypes(), []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter(p => p.type === activeFilter);
  }, [activeFilter]);

  const handleViewCaseStudy = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  return (
    <section id="projects" className="py-12 md:py-20 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/3 left-0 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-violet-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-0 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-purple-500/10 rounded-full blur-3xl" />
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
              My Portfolio
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2"
            >
              Featured Projects
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 mt-3 md:mt-4 max-w-2xl mx-auto text-sm sm:text-base"
            >
              A collection of projects showcasing my expertise in building scalable,
              production-ready applications
            </motion.p>
          </div>
        </AnimatedSection>

        {/* Filter Buttons */}
        <AnimatedSection delay={0.2}>
          <motion.div
            className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 md:mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {projectTypes.map((type, index) => (
              <motion.button
                key={type}
                onClick={() => setActiveFilter(type)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-medium text-xs sm:text-sm transition-all duration-300 min-h-[40px] ${
                  activeFilter === type
                    ? 'bg-gradient-to-r from-purple-600 to-violet-600 text-white shadow-lg shadow-purple-500/30'
                    : 'glass-effect text-gray-300 hover:text-white border border-purple-500/20 hover:border-purple-500/50'
                }`}
              >
                {type}
                {activeFilter === type && (
                  <motion.span
                    className="ml-2 inline-block"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500 }}
                  >
                    ({filteredProjects.length})
                  </motion.span>
                )}
              </motion.button>
            ))}
          </motion.div>
        </AnimatedSection>

        {/* Projects Grid with AnimatePresence for smooth transitions */}
        <motion.div
          layout
          className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onViewCaseStudy={handleViewCaseStudy}
            />
          ))}
        </motion.div>

        {/* No Projects Message */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-gray-400 text-lg">No projects found for this category.</p>
          </motion.div>
        )}

        {/* Call to Action */}
        <AnimatedSection delay={0.5}>
          <motion.div
            className="mt-10 md:mt-16 text-center glass-effect p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 md:mb-4">
              Want to see more?
            </h3>
            <p className="text-gray-300 mb-4 md:mb-6 text-sm sm:text-base">
              Check out my GitHub for more projects and open-source contributions
            </p>
            <motion.a
              href="https://github.com/riajulislam17"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-violet-600 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all text-sm sm:text-base"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaGithub className="text-lg sm:text-xl" />
              Visit GitHub
            </motion.a>
          </motion.div>
        </AnimatedSection>
      </div>

      {/* Project Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
};

export default Projects;
