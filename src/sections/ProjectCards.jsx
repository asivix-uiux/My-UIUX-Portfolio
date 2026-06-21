import { motion } from 'framer-motion';
import { WORK_ITEMS } from '../data/constants';

export default function ProjectCards() {
  return (
    <section id="work" className="py-32 px-4 md:px-8 max-w-7xl mx-auto relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4">Selected Work</h2>
        <p className="text-slate-400 max-w-xl">A collection of digital experiences crafted with precision, motion, and purpose.</p>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {WORK_ITEMS.map((item, i) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="glass-card glass-glow group overflow-hidden flex flex-col cursor-pointer"
          >
            {/* Image Container */}
            <div className="h-64 sm:h-80 w-full overflow-hidden relative">
              <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
              <img loading="lazy" 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            
            {/* Content Container */}
            <div className="p-8 flex justify-between items-end bg-gradient-to-t from-slate-900/80 to-transparent absolute bottom-0 w-full z-20">
              <div>
                <span className="text-indigo-300 text-sm font-medium tracking-wider uppercase mb-2 block">
                  {item.category}
                </span>
                <h3 className="text-2xl font-bold tracking-tight text-white group-hover:text-indigo-200 transition-colors">
                  {item.title}
                </h3>
              </div>
              <div className="w-10 h-10 rounded-full glass-card flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
