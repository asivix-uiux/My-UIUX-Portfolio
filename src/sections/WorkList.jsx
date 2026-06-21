import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioProjects } from '../data/constants';

export default function WorkList() {
  const [activeItem, setActiveItem] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Smooth out cursor tracking by calculating offset from container center or pure client coords
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="py-32 px-4 md:px-8 max-w-7xl mx-auto relative" ref={containerRef}>
      <div className="relative z-20 container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter text-white [text-shadow:_0_0_30px_rgba(255,255,255,0.6)] mb-12 md:mb-20">
          SELECTED WORKS
        </h2>
      </div>
      <div className="flex flex-col w-full border-t border-white/20">
        {portfolioProjects.map((item) => (
          <a 
            key={item.id}
            href={item.figmaLink || undefined}
            target={item.figmaLink ? "_blank" : undefined}
            rel={item.figmaLink ? "noopener noreferrer" : undefined}
            onClick={(e) => {
              if (!item.figmaLink) e.preventDefault();
            }}
            onMouseEnter={() => setActiveItem(item)}
            onMouseLeave={() => setActiveItem(null)}
            className={`group interactive-hover relative flex justify-between items-center py-12 md:py-16 border-b border-white/20 cursor-none block ${!item.figmaLink ? 'opacity-70' : ''}`}
          >
            {/* Premium Hover Flag Reveal with Wave Effect */}
            {item.countryCode && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, rotate: 0, y: 0 }}
                animate={
                  activeItem?.id === item.id 
                    ? { opacity: 1, scale: 1, rotate: [0, -8, 6, -4, 0], y: [0, -2, 1, -1, 0] }
                    : { opacity: 0, scale: 0.95, rotate: 0, y: 0 }
                }
                transition={
                  activeItem?.id === item.id
                    ? {
                        opacity: { duration: 0.4, ease: "easeOut" },
                        scale: { duration: 0.4, ease: "easeOut" },
                        rotate: { repeat: Infinity, duration: 1.2, ease: "easeInOut" },
                        y: { repeat: Infinity, duration: 1.2, ease: "easeInOut" }
                      }
                    : { duration: 0.4, ease: "easeOut" }
                }
                className="absolute top-4 right-8 md:top-8 md:right-12 z-10 pointer-events-none origin-bottom-left"
              >
                <img loading="lazy" 
                  src={`https://flagcdn.com/w40/${item.countryCode}.png`} 
                  alt={item.country} 
                  className="w-6 md:w-8 h-auto rounded-[2px] shadow-lg border border-white/10" 
                />
              </motion.div>
            )}

            <div className="flex items-center gap-8 md:gap-16">
              <span className="text-white/30 font-medium text-lg md:text-xl transition-colors duration-300 group-hover:text-white/70">
                {item.id}
              </span>
              <h3 className="text-4xl md:text-6xl font-black tracking-tighter uppercase transition-transform duration-500 group-hover:translate-x-4">
                {item.title}
              </h3>
            </div>
            
            <div className="hidden md:block relative overflow-hidden h-[60px] min-w-[250px]">
              <div className="flex flex-col items-end transition-transform duration-500 group-hover:-translate-y-full">
                <span className="text-lg font-medium text-slate-300">{item.caption}</span>
                {item.country && <span className="text-sm font-medium text-slate-500 mt-1">{item.country}</span>}
              </div>
              <div className="absolute inset-0 flex items-center justify-end transition-transform duration-500 translate-y-full group-hover:translate-y-0">
                <span className="text-lg font-bold text-white">
                  {item.figmaLink ? 'VIEW PROJECT' : 'COMING SOON'}
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Floating Image Reveal (Hidden on Mobile) */}
      <div className="hidden md:block pointer-events-none fixed top-0 left-0 w-full h-full z-50 overflow-hidden">
        <AnimatePresence>
          {activeItem && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                x: mousePos.x - 200, // Center image (width 400/2)
                y: mousePos.y - 250  // Center image (height 500/2)
              }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 400, damping: 30, mass: 0.5 }}
              className="absolute w-[400px] h-[500px] pointer-events-none rounded-2xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden bg-[#05050A]"
            >
              <img loading="lazy" 
                src={activeItem.image} 
                alt={activeItem.title} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
