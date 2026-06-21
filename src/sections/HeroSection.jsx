import { motion } from 'framer-motion';

export default function HeroSection({ isPreloaderDone = true }) {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
      

      {/* Main Typography Layer (Z-20: Behind Portrait) */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none -mt-16 md:-mt-28">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={isPreloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-[12vw] md:text-[14vw] font-black leading-[0.8] tracking-tighter text-white"
        >
          CREATIVE
        </motion.h1>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={isPreloaderDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
          className="text-[12vw] md:text-[14vw] font-black leading-[0.8] tracking-tighter text-outline"
        >
          DEVELOPER
        </motion.h1>
      </div>

      {/* Floating Sub-text Badge (Z-40: Above everything) */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={isPreloaderDone ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
        transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
        className="absolute bottom-40 md:bottom-52 right-8 md:right-16 z-40 glass-pill px-6 py-4 rounded-2xl max-w-xs shadow-[0_0_20px_rgba(255,255,255,0.05)] border-white/30"
      >
        <p className="text-sm md:text-sm font-medium leading-relaxed tracking-wide text-white/90">
          <span className="text-indigo-300 font-bold block mb-1">Specializing in</span>
          Product Design & Development
        </p>
      </motion.div>

      {/* Portrait Layer (Z-30: In front of typography, below nav/cursor) */}
      <motion.div 
        initial={{ y: '100%' }}
        animate={isPreloaderDone ? { y: '0%' } : { y: '100%' }}
        transition={{ 
          type: "spring", 
          stiffness: 40, 
          damping: 20, 
          delay: 0.3 
        }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 z-30 interactive-hover h-[60vh] md:h-[75vh]"
      >
        <img loading="lazy" 
          src="/portrait.png" 
          alt="Asitha Jyarathne" 
          className="h-full w-auto object-contain drop-shadow-[0_0_50px_rgba(0,0,0,0.5)] [mask-image:linear-gradient(to_top,transparent_0%,black_20%,black_100%)] -webkit-[mask-image:linear-gradient(to_top,transparent_0%,black_20%,black_100%)]"
          onError={(e) => {
            // Fallback just in case portrait.png is missing to avoid a broken UI.
            e.target.style.display = 'none';
          }}
        />
      </motion.div>

    </section>
  );
}
