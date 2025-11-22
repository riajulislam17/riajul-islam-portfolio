import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useCallback } from 'react';
import { Project } from '@/utils/types';
import {
  FaTimes,
  FaExclamationTriangle,
  FaLightbulb,
  FaExclamationCircle,
  FaChartLine,
  FaExternalLinkAlt,
  FaGithub,
  FaNpm,
} from 'react-icons/fa';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectModal = ({ project, isOpen, onClose }: ProjectModalProps) => {
  // Handle ESC key press
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, handleKeyDown]);

  if (!project || !project.caseStudy) return null;

  const { caseStudy } = project;

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const modalVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: 50,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 300,
        damping: 30,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: 50,
      transition: {
        duration: 0.2,
      },
    },
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1 + 0.2,
        duration: 0.5,
      },
    }),
  };

  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.3,
      },
    }),
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-8"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl sm:rounded-3xl border border-purple-500/30 shadow-2xl"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              className={`sticky top-0 z-10 bg-gradient-to-r ${project.gradient} p-4 sm:p-6 md:p-8 rounded-t-2xl sm:rounded-t-3xl`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <motion.span
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-white/80 text-sm font-medium mb-2 block"
                  >
                    {project.type}
                  </motion.span>
                  <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-2xl sm:text-3xl md:text-4xl font-bold text-white"
                  >
                    {project.title}
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-white/80 mt-2"
                  >
                    {project.subtitle}
                  </motion.p>
                </div>

                {/* Close Button */}
                <motion.button
                  onClick={onClose}
                  className="p-2.5 sm:p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 flex items-center justify-center"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaTimes className="text-white text-xl sm:text-xl" />
                </motion.button>
              </div>

              {/* Links */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-3 mt-4"
              >
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-white text-sm transition-colors"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-white text-sm transition-colors"
                  >
                    <FaGithub /> GitHub
                  </a>
                )}
                {project.npmUrl && (
                  <a
                    href={project.npmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-white text-sm transition-colors"
                  >
                    <FaNpm /> NPM Package
                  </a>
                )}
              </motion.div>
            </div>

            {/* Case Study Content */}
            <div className="p-4 sm:p-6 md:p-8 space-y-6 sm:space-y-8">
              {/* Problem Section */}
              <motion.div
                custom={0}
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
                className="space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-red-500/20 text-red-400">
                    <FaExclamationTriangle className="text-xl" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    The Problem
                  </h3>
                </div>
                <p className="text-gray-300 leading-relaxed pl-0 sm:pl-14 text-sm sm:text-base">
                  {caseStudy.problem}
                </p>
              </motion.div>

              {/* Solution Section */}
              <motion.div
                custom={1}
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
                className="space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-green-500/20 text-green-400">
                    <FaLightbulb className="text-xl" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    The Solution
                  </h3>
                </div>
                <p className="text-gray-300 leading-relaxed pl-0 sm:pl-14 text-sm sm:text-base">
                  {caseStudy.solution}
                </p>
              </motion.div>

              {/* Challenges Section */}
              <motion.div
                custom={2}
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
                className="space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-yellow-500/20 text-yellow-400">
                    <FaExclamationCircle className="text-xl" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    Challenges Overcome
                  </h3>
                </div>
                <ul className="space-y-3 pl-0 sm:pl-14">
                  {caseStudy.challenges.map((challenge, index) => (
                    <motion.li
                      key={index}
                      custom={index}
                      variants={listItemVariants}
                      initial="hidden"
                      animate="visible"
                      className="flex items-start gap-3 text-gray-300"
                    >
                      <span className="w-2 h-2 mt-2 rounded-full bg-yellow-400 flex-shrink-0" />
                      {challenge}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Impact Section */}
              <motion.div
                custom={3}
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
                className="space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-purple-500/20 text-purple-400">
                    <FaChartLine className="text-xl" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    Impact & Results
                  </h3>
                </div>
                <ul className="space-y-3 pl-0 sm:pl-14">
                  {caseStudy.impact.map((impact, index) => (
                    <motion.li
                      key={index}
                      custom={index}
                      variants={listItemVariants}
                      initial="hidden"
                      animate="visible"
                      className="flex items-start gap-3 text-gray-300"
                    >
                      <motion.span
                        className="w-6 h-6 mt-0.5 rounded-full bg-gradient-to-r from-purple-500 to-violet-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                        whileHover={{ scale: 1.2 }}
                      >
                        {index + 1}
                      </motion.span>
                      {impact}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Technologies */}
              <motion.div
                custom={4}
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
                className="space-y-4"
              >
                <h3 className="text-xl font-bold text-white">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 + 0.5 }}
                      whileHover={{ scale: 1.1, y: -3 }}
                      className="px-4 py-2 bg-gradient-to-r from-purple-600/20 to-violet-600/20 border border-purple-500/30 rounded-full text-purple-300 text-sm font-medium"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="p-6 sm:p-8 border-t border-white/10"
            >
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <p className="text-gray-400 text-sm text-center sm:text-left">
                  Press <kbd className="px-2 py-1 bg-gray-700 rounded text-xs">ESC</kbd> or click outside to close
                </p>
                <motion.button
                  onClick={onClose}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-violet-600 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-purple-500/30 transition-shadow cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Close Case Study
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
