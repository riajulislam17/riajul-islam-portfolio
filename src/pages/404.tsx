import { motion } from 'framer-motion';
import Link from 'next/link';
import Head from 'next/head';
import { FaHome, FaArrowLeft } from 'react-icons/fa';

const NotFound = () => {
  return (
    <>
      <Head>
        <title>404 - Page Not Found | Riajul Islam</title>
        <meta name="description" content="The page you're looking for doesn't exist." />
      </Head>

      <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#0a0a0a]">
        {/* Background Decoration */}
        <div className="absolute inset-0 z-0">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, 30, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              x: [0, -50, 0],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4">
          {/* 404 Number */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
            className="relative"
          >
            <motion.h1
              className="text-[150px] md:text-[200px] font-bold gradient-text leading-none"
              animate={{
                textShadow: [
                  '0 0 20px rgba(139, 92, 246, 0.5)',
                  '0 0 40px rgba(139, 92, 246, 0.8)',
                  '0 0 20px rgba(139, 92, 246, 0.5)',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              404
            </motion.h1>

            {/* Glitch Effect Lines */}
            <motion.div
              className="absolute inset-0 opacity-20"
              animate={{
                clipPath: [
                  'inset(0 0 100% 0)',
                  'inset(0 0 0% 0)',
                  'inset(100% 0 0 0)',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear',
                times: [0, 0.5, 1],
              }}
            >
              <h1 className="text-[150px] md:text-[200px] font-bold text-purple-500 leading-none">
                404
              </h1>
            </motion.div>
          </motion.div>

          {/* Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-8"
          >
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
              Oops! Page Not Found
            </h2>
            <p className="text-gray-400 text-lg max-w-md mx-auto mb-8">
              The page you&apos;re looking for seems to have wandered off into the digital void.
            </p>
          </motion.div>

          {/* Floating Elements */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 bg-purple-500 rounded-full"
              style={{
                left: `${20 + i * 20}%`,
                top: `${30 + (i % 3) * 15}%`,
              }}
              animate={{
                y: [-20, 20, -20],
                opacity: [0.3, 1, 0.3],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 2 + i * 0.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.2,
              }}
            />
          ))}

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/">
              <motion.button
                className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-violet-600 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaHome className="text-lg" />
                Back to Home
              </motion.button>
            </Link>

            <motion.button
              onClick={() => window.history.back()}
              className="flex items-center gap-2 px-8 py-4 glass-effect border border-purple-500/30 rounded-full text-white font-semibold hover:border-purple-500/60 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaArrowLeft className="text-lg" />
              Go Back
            </motion.button>
          </motion.div>

          {/* Animated Code Snippet */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="mt-12 glass-effect p-6 rounded-xl max-w-md mx-auto text-left"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <motion.code
              className="text-sm text-gray-300 font-mono"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-purple-400">const</span>{' '}
              <span className="text-blue-300">page</span> ={' '}
              <span className="text-green-300">&apos;/your-page&apos;</span>;
              <br />
              <span className="text-purple-400">if</span> (!page.
              <span className="text-yellow-300">exists</span>()) {'{'}
              <br />
              {'  '}
              <span className="text-red-400">throw</span>{' '}
              <span className="text-purple-400">new</span>{' '}
              <span className="text-blue-300">Error</span>(
              <span className="text-green-300">&apos;404&apos;</span>);
              <br />
              {'}'}
            </motion.code>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default NotFound;
