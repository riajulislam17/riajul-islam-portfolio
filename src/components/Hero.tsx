import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import { personalInfo, socialLinks, heroContent } from '@/utils/constants';
import { FaChevronDown } from 'react-icons/fa';

// Typing animation roles
const typingRoles = [
  'Frontend Developer',
  'React Expert',
  'Next.js Developer',
  'UI/UX Enthusiast',
];

const Hero = () => {
  const [displayedText, setDisplayedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Parallax scrolling
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const orb1Y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const orb2Y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const orb3Y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Typing animation with multiple roles
  useEffect(() => {
    const currentRole = typingRoles[roleIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseTime = isDeleting ? 500 : 2000;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentRole.length) {
          setDisplayedText(currentRole.slice(0, displayedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(displayedText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % typingRoles.length);
        }
      }

      if (displayedText.length > 0 && !isTypingComplete) {
        setIsTypingComplete(true);
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex, isTypingComplete]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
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
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated Background with Parallax */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-violet-900/20 to-blue-900/20 animate-gradient" />

        {/* Floating Orbs with Parallax - Responsive sizes - Optimized for performance */}
        <motion.div
          className="absolute top-10 sm:top-20 left-5 sm:left-10 w-32 h-32 sm:w-48 sm:h-48 md:w-72 md:h-72 bg-purple-500/30 rounded-full blur-2xl sm:blur-3xl will-change-transform"
          style={{ y: orb1Y }}
          initial={{ opacity: 0.5 }}
          animate={{ opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-40 h-40 sm:w-64 sm:h-64 md:w-96 md:h-96 bg-violet-500/30 rounded-full blur-2xl sm:blur-3xl will-change-transform"
          style={{ y: orb2Y }}
          initial={{ opacity: 0.5 }}
          animate={{ opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 sm:w-56 sm:h-56 md:w-80 md:h-80 bg-blue-500/20 rounded-full blur-2xl sm:blur-3xl will-change-transform"
          style={{ y: orb3Y }}
          initial={{ opacity: 0.3 }}
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Content with Parallax */}
      <motion.div
        className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <motion.div variants={itemVariants} className="mb-4 sm:mb-6">
          <span className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 bg-purple-500/10 border border-purple-500/30 rounded-full text-purple-400 text-xs sm:text-sm font-medium">
            👋 {heroContent.greeting}
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-2 sm:mb-4 leading-tight"
        >
          <span className="block text-white mb-1 sm:mb-2">Hi, I&apos;m</span>
          <span className="block gradient-text">{personalInfo.name}</span>
        </motion.h1>

        <motion.div variants={itemVariants} className="mb-6 sm:mb-8 h-10 sm:h-12 md:h-16">
          <h2 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-300">
            {displayedText}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="inline-block w-0.5 sm:w-1 h-5 sm:h-6 md:h-8 ml-1 bg-purple-500 align-middle"
            />
          </h2>
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="text-sm sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-8 sm:mb-12 px-2"
        >
          {heroContent.subtitle}
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-12"
        >
          <motion.a
            href={heroContent.primaryCTA.href}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector(heroContent.primaryCTA.href)?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-violet-600 rounded-full text-white font-semibold text-base sm:text-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all cursor-pointer text-center"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(168, 85, 247, 0.5)' }}
            whileTap={{ scale: 0.95 }}
          >
            {heroContent.primaryCTA.text}
          </motion.a>
          <motion.a
            href={heroContent.secondaryCTA.href}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector(heroContent.secondaryCTA.href)?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 border-2 border-purple-500 rounded-full text-white font-semibold text-base sm:text-lg hover:bg-purple-500/10 transition-all cursor-pointer text-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {heroContent.secondaryCTA.text}
          </motion.a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-4 sm:gap-6"
          role="list"
          aria-label="Social media links"
        >
          {socialLinks.map((social, index) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors p-2"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, y: 20 }}
                animate={isTypingComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: index * 0.1 }}
                aria-label={`Visit my ${social.name} profile`}
                role="listitem"
              >
                <Icon className="text-2xl sm:text-3xl" style={{ color: social.color }} aria-hidden="true" />
              </motion.a>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex flex-col items-center text-gray-400 hover:text-white transition-colors cursor-pointer p-2"
          aria-label="Scroll down to About section"
        >
          <span className="text-xs sm:text-sm mb-1 sm:mb-2">Scroll Down</span>
          <FaChevronDown className="text-xl sm:text-2xl" aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
