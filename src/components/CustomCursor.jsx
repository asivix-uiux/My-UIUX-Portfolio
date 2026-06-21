import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);

  // Instant mouse position values
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Physics-based spring configuration for the outer ring delay
  const springConfig = { stiffness: 150, damping: 15, mass: 0.5 };
  const outerX = useSpring(mouseX, springConfig);
  const outerY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      // Detect if we are hovering over any interactive/clickable element
      const isClickable = 
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('clickable');

      setIsHovering(isClickable);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] custom-cursor-wrapper">
      {/* Ambient Blur Glow */}
      <motion.div
        className="fixed top-0 left-0 rounded-full mix-blend-screen"
        style={{
          x: outerX,
          y: outerY,
          translateX: '-50%',
          translateY: '-50%',
          width: 400,
          height: 400,
          background: 'radial-gradient(circle, rgba(147, 51, 234, 0.15) 0%, rgba(6, 182, 212, 0.1) 40%, rgba(0,0,0,0) 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Outer Cursor (The Eye-Catchy Ring) */}
      <motion.div
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border border-cyan-500/50 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
        style={{
          x: outerX,
          y: outerY,
          translateX: '-50%',
          translateY: '-50%',
          width: 32,
          height: 32,
        }}
        animate={{
          scale: isHovering ? 1.6 : 1,
          backgroundColor: isHovering ? 'rgba(6, 182, 212, 0.2)' : 'rgba(0, 0, 0, 0)',
          backdropFilter: isHovering ? 'blur(4px)' : 'blur(0px)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {/* Dynamic Icon centered inside the ring on hover */}
        {isHovering && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-cyan-300"
          >
            <ArrowUpRight size={14} strokeWidth={3} />
          </motion.div>
        )}
      </motion.div>

      {/* Inner Cursor (The Dot) */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_#22d3ee]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
    </div>
  );
}
