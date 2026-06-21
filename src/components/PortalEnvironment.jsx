import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function PortalEnvironment({ data }) {
  const containerRef = useRef(null);
  
  // Optional: subtle parallax effect for the background based on scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <div 
      ref={containerRef}
      className="relative w-screen h-screen flex-shrink-0 flex items-center justify-center overflow-hidden snap-center"
    >
      {/* Background Image with slight scale animation for cinematic feel */}
      <motion.div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url(${data.bgImage})`,
          scale: backgroundScale,
        }}
      />
      
      {/* Dark Overlay */}
      <div 
        className="absolute inset-0 z-10 bg-charcoal"
        style={{ opacity: data.overlayOpacity }}
      />

      {/* Content Container */}
      <motion.div 
        className="relative z-20 flex flex-col items-center text-center max-w-4xl px-8"
        style={{ y: textY }}
      >
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gold tracking-[0.2em] text-sm uppercase mb-6 block"
        >
          {data.subtitle}
        </motion.span>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 text-parchment drop-shadow-2xl"
        >
          {data.title}
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          viewport={{ once: true }}
          className="text-lg md:text-xl text-parchment-dim max-w-2xl mx-auto leading-relaxed"
        >
          {data.description}
        </motion.p>

        {data.type === 'hero' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 flex flex-col items-center"
          >
            <span className="text-xs text-parchment-dim uppercase tracking-widest mb-4">Scroll to Explore</span>
            <div className="w-[1px] h-16 bg-gradient-to-b from-gold to-transparent" />
          </motion.div>
        )}

        {data.type === 'project' && (
          <motion.a 
            href={data.link}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            viewport={{ once: true }}
            className="mt-12 inline-block px-8 py-4 border border-gold/30 hover:border-gold text-gold transition-colors duration-500 uppercase tracking-widest text-sm"
          >
            Enter Portal
          </motion.a>
        )}
      </motion.div>
    </div>
  );
}
