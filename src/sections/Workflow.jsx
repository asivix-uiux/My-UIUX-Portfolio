import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const steps = [
  {
    id: '01',
    title: 'Product Strategy',
    description: 'Defining architecture, user journeys, and cross-functional ideation.'
  },
  {
    id: '02',
    title: 'UI/UX Design',
    description: 'Crafting high-fidelity interfaces, design systems, and seamless user experiences.'
  },
  {
    id: '03',
    title: 'Motion Design',
    description: 'Choreographing micro-interactions and fluid animations for a premium feel.'
  },
  {
    id: '04',
    title: 'Frontend Engineering',
    description: 'Translating design into pixel-perfect, highly optimized React architectures.'
  }
];

export default function Workflow() {
  const containerRef = useRef(null);
  
  // Tie the glow line height to scroll progress within this specific section container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="relative py-24 md:py-32 w-full min-h-screen overflow-hidden">
      
      {/* Premium Background Blurry Blobs */}
      <div className="absolute top-[20%] left-[10%] w-[40vw] h-[40vw] bg-blue-900/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[30vw] h-[30vw] bg-cyan-900/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-24 px-4 relative z-20">
        <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight">
          My <span className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]">Workflow</span>
        </h2>
      </div>

      {/* Scroll-Linked Interactive Timeline Container */}
      <div className="relative max-w-5xl mx-auto px-4 md:px-8">
        
        {/* Subtle Background Vertical Line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-slate-800 -translate-x-1/2 z-0" />
        
        {/* Glowing Progress Fill Line (Scroll-Triggered) */}
        <motion.div 
          className="absolute left-8 md:left-1/2 top-0 w-1 bg-gradient-to-b from-cyan-400 to-blue-600 shadow-[0_0_15px_rgba(34,211,238,0.5)] -translate-x-1/2 origin-top rounded-full z-10"
          style={{ height: lineHeight }}
        />

        {/* Workflow Nodes */}
        <div className="flex flex-col gap-12 md:gap-32 relative z-20 py-10">
          {steps.map((step, index) => {
            const isLeft = index % 2 === 0;

            const CardContent = () => (
              <motion.div 
                initial={{ opacity: 0, x: isLeft ? -50 : 50, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-20% 0px -20% 0px" }}
                transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
                className={`w-full md:w-5/12 pl-16 md:pl-0 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}
              >
                <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 p-6 md:p-8 rounded-2xl shadow-2xl hover:bg-slate-800/80 transition-colors duration-300">
                  <span className="text-cyan-400 font-mono text-xs md:text-sm font-bold tracking-widest mb-3 block">
                    {step.id} // PHASE
                  </span>
                  <h3 className="text-xl md:text-3xl font-bold text-white mb-3 md:mb-4">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed text-sm md:text-base font-medium">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );

            return (
              <div key={step.id} className="flex flex-col md:flex-row items-center justify-between w-full relative">
                
                {/* Active Glowing Dot (Central Node) */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-30">
                  <div className="w-4 h-4 rounded-full bg-slate-950 border-2 border-slate-700 z-10" />
                  
                  <motion.div 
                    className="absolute w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.9)] z-20"
                    initial={{ scale: 0, opacity: 0 }}
                    // It lights up exactly when it crosses the vertical center of the screen
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: false, margin: "-50% 0px -50% 0px" }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                  
                  {/* Radar Pulse Effect */}
                  <motion.div 
                    className="absolute w-10 h-10 rounded-full border border-cyan-400 z-0"
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1.5, opacity: 0 }}
                    viewport={{ once: false, margin: "-50% 0px -50% 0px" }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                  />
                </div>

                {/* Alternating Layout Structure */}
                {isLeft ? (
                  <>
                    <CardContent />
                    <div className="hidden md:block w-5/12" />
                  </>
                ) : (
                  <>
                    <div className="hidden md:block w-5/12" />
                    <CardContent />
                  </>
                )}

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
