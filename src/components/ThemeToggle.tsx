import { motion } from 'framer-motion';
import { FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '@/context/ThemeContext';

const ThemeToggle = () => {
  const { toggleTheme, isDark } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative w-14 h-7 rounded-full p-1 transition-colors duration-300 cursor-pointer"
      style={{
        backgroundColor: isDark ? 'rgba(139, 92, 246, 0.3)' : 'rgba(251, 191, 36, 0.3)',
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {/* Track background */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{
          background: isDark
            ? 'linear-gradient(to right, #4c1d95, #7c3aed)'
            : 'linear-gradient(to right, #fbbf24, #f59e0b)',
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Toggle knob */}
      <motion.div
        className="relative w-5 h-5 rounded-full flex items-center justify-center shadow-md"
        animate={{
          x: isDark ? 0 : 28,
          backgroundColor: isDark ? '#1e1b4b' : '#fef3c7',
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 30,
        }}
      >
        <motion.div
          animate={{ rotate: isDark ? 0 : 360 }}
          transition={{ duration: 0.5 }}
        >
          {isDark ? (
            <FaMoon className="text-xs text-purple-300" />
          ) : (
            <FaSun className="text-xs text-amber-500" />
          )}
        </motion.div>
      </motion.div>

      {/* Stars for dark mode */}
      {isDark && (
        <>
          <motion.div
            className="absolute top-1 right-2 w-1 h-1 bg-white rounded-full"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-1.5 right-3 w-0.5 h-0.5 bg-white rounded-full"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
          />
        </>
      )}
    </motion.button>
  );
};

export default ThemeToggle;
