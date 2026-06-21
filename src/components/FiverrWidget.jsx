import { motion } from 'framer-motion';

export default function FiverrWidget() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
      className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-[100]"
    >
      <motion.a
        href="https://www.fiverr.com/s/bdR7R8k"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05, y: -5 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="flex items-center gap-4 px-5 py-3 rounded-full bg-slate-900/80 backdrop-blur-xl border border-white/10 shadow-2xl hover:bg-slate-800/90 transition-colors cursor-pointer group"
      >
        {/* Avatar Container */}
        <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden bg-slate-800 border border-white/5 shadow-inner">
          <img loading="lazy" 
            src="/portrait.png" 
            alt="Asivix Profile" 
            className="w-full h-full object-cover scale-150 object-top"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          {/* Online Status Indicator */}
          <div className="absolute bottom-0 right-0 w-3 h-3 md:w-3.5 md:h-3.5 bg-green-500 rounded-full border-2 border-slate-900 z-10">
            <span className="absolute inset-0 rounded-full bg-green-500 animate-pulse opacity-75" />
          </div>
        </div>

        {/* Text Block */}
        <div className="flex flex-col">
          <span className="text-white font-bold text-sm md:text-base leading-tight group-hover:text-cyan-400 transition-colors">
            Message Asivix
          </span>
          <span className="text-slate-400 text-[10px] md:text-xs font-medium mt-0.5">
            Online • Avg. response time: 1 Hour
          </span>
        </div>
      </motion.a>
    </motion.div>
  );
}
