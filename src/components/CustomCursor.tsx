import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useIsMobile } from '@/hooks/useReducedMotion';

const CustomCursor = () => {
  const isMobile = useIsMobile();
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 400 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  // Pre-create springs for trailing dots (hooks must be called at top level)
  const trail1X = useSpring(cursorX, { damping: 30, stiffness: 300 });
  const trail1Y = useSpring(cursorY, { damping: 30, stiffness: 300 });
  const trail2X = useSpring(cursorX, { damping: 35, stiffness: 250 });
  const trail2Y = useSpring(cursorY, { damping: 35, stiffness: 250 });
  const trail3X = useSpring(cursorX, { damping: 40, stiffness: 200 });
  const trail3Y = useSpring(cursorY, { damping: 40, stiffness: 200 });

  const trailSprings = [
    { x: trail1X, y: trail1Y, size: 4.5, opacity: 0.2 },
    { x: trail2X, y: trail2Y, size: 3, opacity: 0.1 },
    { x: trail3X, y: trail3Y, size: 1.5, opacity: 0 },
  ];

  useEffect(() => {
    if (isMobile) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    // Detect hoverable elements
    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isHoverable =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('cursor-pointer');
      setIsHovering(!!isHoverable);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleElementHover);
    document.body.addEventListener('mouseenter', handleMouseEnter);
    document.body.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleElementHover);
      document.body.removeEventListener('mouseenter', handleMouseEnter);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [cursorX, cursorY, isMobile, isVisible]);

  if (isMobile) return null;

  return (
    <div className="custom-cursor">
      {/* Main cursor dot */}
      <motion.div
        className="fixed pointer-events-none z-[9999]"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      >
        <motion.div
          className="relative -translate-x-1/2 -translate-y-1/2"
          animate={{
            scale: isHovering ? 1.5 : 1,
          }}
          transition={{ duration: 0.2 }}
        >
          {/* Outer ring */}
          <motion.div
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-purple-500"
            animate={{
              width: isHovering ? 50 : 40,
              height: isHovering ? 50 : 40,
              opacity: isVisible ? 0.5 : 0,
            }}
            transition={{ duration: 0.2 }}
          />

          {/* Inner dot */}
          <motion.div
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-purple-500 to-violet-500"
            animate={{
              width: isHovering ? 12 : 8,
              height: isHovering ? 12 : 8,
              opacity: isVisible ? 1 : 0,
            }}
            transition={{ duration: 0.2 }}
          />
        </motion.div>
      </motion.div>

      {/* Trailing dots */}
      {trailSprings.map((trail, i) => (
        <motion.div
          key={i}
          className="fixed pointer-events-none z-[9998]"
          style={{
            x: trail.x,
            y: trail.y,
          }}
        >
          <motion.div
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500"
            animate={{
              width: trail.size,
              height: trail.size,
              opacity: isVisible ? trail.opacity : 0,
            }}
            transition={{ duration: 0.2 }}
          />
        </motion.div>
      ))}
    </div>
  );
};

export default CustomCursor;
