import { motion } from 'framer-motion';

const images = [
  'm1.png',
  'm2.png',
  'm3.png',
  'm4.png',
  'm5.png'
];

// Duplicate the array to ensure a seamless infinite loop.
// The track will animate from 0% to -50%, meaning it scrolls exactly one full set of images before seamlessly snapping back to 0%.
const marqueeImages = [...images, ...images];

export default function GlobalCollaboration() {
  return (
    <section className="relative py-24 md:py-32 flex flex-col items-center justify-start overflow-hidden border-t border-white/10">
      
      {/* Header */}
      <div className="text-center mb-16 px-4 relative z-20">
        <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-4">
          Global <span className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]">Collaboration</span>
        </h2>
        <p className="text-slate-400 text-lg md:text-xl font-medium">
          Building digital products across timezones.
        </p>
      </div>

      {/* Marquee Wrapper with Edge Fades */}
      <div className="w-full overflow-hidden relative py-10 z-10 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="flex gap-4 md:gap-8 w-max animate-marquee-track">
          {marqueeImages.map((img, index) => (
            <motion.div
              key={index}
              whileHover="hover"
              initial="initial"
              variants={{
                initial: { scale: 1 },
                hover: { scale: 1.05 }
              }}
              className="relative w-[300px] h-[200px] md:w-[400px] md:h-[250px] rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden flex-shrink-0 cursor-pointer shadow-lg transition-all duration-300"
            >
              <motion.img 
                src={img} 
                alt={`Collaboration screenshot ${index}`}
                variants={{
                  initial: { filter: "grayscale(50%)", opacity: 0.8 },
                  hover: { filter: "grayscale(0%)", opacity: 1 }
                }}
                transition={{ duration: 0.3 }}
                className="w-full h-full object-cover"
              />
              {/* Optional Glow Overlay on Hover */}
              <motion.div 
                variants={{
                  initial: { opacity: 0 },
                  hover: { opacity: 1 }
                }}
                className="absolute inset-0 shadow-[inset_0_0_30px_rgba(34,211,238,0.3)] pointer-events-none"
              />
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* 
        CRITICAL JITTER-FREE FIX:
        Since Framer Motion's `animate={{ x: ["0%", "-50%"] }}` cannot pause gracefully without resetting to 0%, 
        we deploy a CSS-driven keyframe for the infinite scroll that supports `animation-play-state: paused`.
        This guarantees the flawless constraint requested by the user.
      */}
      <style>{`
        @keyframes customMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-track {
          animation: customMarquee 30s linear infinite;
        }
        .animate-marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
