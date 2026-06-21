import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, Cpu, PenTool, Music, Globe, Quote } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';

export default function AboutMe() {
  const scrollRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start center", "end center"]
  });
  
  // The line draws downwards as the user scrolls
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  
  // Stagger config for Hero Intro
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <section id="about" className="relative w-full py-32 px-4 md:px-8 max-w-7xl mx-auto flex flex-col gap-32">
      
      {/* 1. Page Header & "Who Am I" (The Hero Bento) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
        {/* Main Intro Card */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="lg:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 flex flex-col justify-center shadow-2xl relative overflow-hidden"
        >
          {/* Subtle gradient blob behind text */}
          <div className="absolute -top-[50%] -left-[20%] w-[80%] h-[150%] bg-purple-600/20 rounded-full mix-blend-screen filter blur-3xl pointer-events-none" />
          
          <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-black tracking-tighter mb-6 leading-tight relative z-10">
            Hey, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-400">Asii.</span><br/>
            <span className="text-white/40 text-2xl md:text-4xl">(aka Asivix)</span>
          </motion.h2>
          
          <motion.p variants={itemVariants} className="text-lg md:text-xl font-medium leading-relaxed text-white/80 max-w-2xl relative z-10">
            A Freelance UI/UX Designer & Full-Stack Developer based in Sri Lanka. I bridge the gap between aesthetic design and complex logic, blending front-end engineering with AI chatbot integrations.
          </motion.p>
        </motion.div>

        {/* Profile / Avatar Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", bounce: 0.4, duration: 1, delay: 0.2 }}
          className="relative aspect-square md:aspect-auto lg:h-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden group shadow-2xl"
        >
          {/* Swirling CSS Background revealed on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[length:200%_200%] animate-gradient bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-400" />
          
          {/* Portrait Image */}
          <img loading="lazy" 
            src="/portrait.png" 
            alt="Asivix Profile" 
            className="absolute inset-0 w-full h-full object-cover object-top scale-110 group-hover:scale-125 transition-transform duration-700 ease-out mix-blend-luminosity group-hover:mix-blend-normal"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          
          {/* Glass overlay that fades on hover */}
          <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-transparent transition-colors duration-700" />
        </motion.div>
      </div>

      {/* 2. The Journey (School, Campus & Achievements) */}
      <div ref={scrollRef} className="relative w-full flex flex-col md:flex-row gap-12 md:gap-24">
        
        {/* Left Side: Title & The Line */}
        <div className="md:w-1/3 relative">
          <div className="sticky top-32">
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/50 mb-4 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-white/30" />
              The Journey
            </h3>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white drop-shadow-lg">
              Academic &<br/>Technical Roots.
            </h2>
          </div>
          
          {/* The Glowing Scroll Line */}
          <div className="hidden md:block absolute top-[200px] bottom-0 right-0 w-[2px] bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              style={{ height: lineHeight }} 
              className="w-full bg-gradient-to-b from-cyan-400 to-purple-500 shadow-[0_0_15px_rgba(34,211,238,0.5)] origin-top"
            />
          </div>
        </div>

        {/* Right Side: Milestones */}
        <div className="md:w-2/3 flex flex-col gap-12 md:gap-24 md:pt-48 pb-20">
          
          {/* Milestone 1 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl relative group"
          >
            {/* Connection node to the line */}
            <div className="hidden md:block absolute top-1/2 -left-[24px] md:-left-[97px] -translate-y-1/2 w-[97px] h-[2px] bg-white/10 group-hover:bg-cyan-400 transition-colors duration-500 z-0" />
            <div className="hidden md:block absolute top-1/2 -left-[24px] md:-left-[97px] -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 border-slate-900 bg-white/20 group-hover:bg-cyan-400 transition-colors duration-500 z-10" />

            <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center mb-6 text-cyan-400">
              <GraduationCap size={24} />
            </div>
            <h4 className="text-2xl font-bold mb-3">University Studies</h4>
            <p className="text-sm font-mono text-cyan-400/80 mb-4">Academic No. PE/2022/035</p>
            <p className="text-white/70 leading-relaxed font-medium">
              Currently diving deep into full-stack development, mastering Java programming labs, and architecting complex event-driven e-commerce projects that scale.
            </p>
          </motion.div>

          {/* Milestone 2 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl relative group"
          >
            {/* Connection node to the line */}
            <div className="hidden md:block absolute top-1/2 -left-[24px] md:-left-[97px] -translate-y-1/2 w-[97px] h-[2px] bg-white/10 group-hover:bg-purple-500 transition-colors duration-500 z-0" />
            <div className="hidden md:block absolute top-1/2 -left-[24px] md:-left-[97px] -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 border-slate-900 bg-white/20 group-hover:bg-purple-500 transition-colors duration-500 z-10" />

            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-6 text-purple-400">
              <Cpu size={24} />
            </div>
            <h4 className="text-2xl font-bold mb-3">The Technical Mind</h4>
            <p className="text-white/70 leading-relaxed font-medium">
              My academic passions extend far beyond just web development. I thrive in deep dives into physics, electronics, MOSFET operation, and thermodynamics.
            </p>
          </motion.div>

        </div>
      </div>

      {/* 3. The Entertainment & Creative Side (Draggable Carousel) */}
      <div className="w-full flex flex-col gap-8">
        <h3 className="text-sm font-bold uppercase tracking-widest text-white/50 flex items-center gap-4">
          <span className="w-8 h-[1px] bg-white/30" />
          Beyond the Code
        </h3>
        
        <div className="w-full overflow-hidden cursor-grab active:cursor-grabbing rounded-3xl pb-8">
          <motion.div 
            drag="x"
            dragConstraints={{ right: 0, left: -600 }}
            className="flex gap-6 w-max"
          >
            {/* Card 1 */}
            <motion.div 
              layout
              className="w-[300px] md:w-[400px] h-[250px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 flex flex-col justify-end group hover:w-[350px] md:hover:w-[450px] transition-all duration-500"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-pink-500/20 rounded-full text-pink-400"><PenTool size={24}/></div>
                <h4 className="text-xl font-bold whitespace-nowrap">Digital Art</h4>
              </div>
              <motion.p layout className="text-sm text-white/60 line-clamp-2 group-hover:line-clamp-none transition-all">
                Crafting complex digital photo manipulations and high-energy event flyers (like boxing promos).
              </motion.p>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              layout
              className="w-[300px] md:w-[400px] h-[250px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 flex flex-col justify-end group hover:w-[350px] md:hover:w-[450px] transition-all duration-500"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-cyan-500/20 rounded-full text-cyan-400"><Cpu size={24}/></div>
                <h4 className="text-xl font-bold whitespace-nowrap">Tinkering & Logic</h4>
              </div>
              <motion.p layout className="text-sm text-white/60 line-clamp-2 group-hover:line-clamp-none transition-all">
                Experimenting with electronics, microcontrollers, and integrating AI into hardware setups.
              </motion.p>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              layout
              className="w-[300px] md:w-[400px] h-[250px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 flex flex-col justify-end group hover:w-[350px] md:hover:w-[450px] transition-all duration-500 relative overflow-hidden"
            >
              <div className="flex items-center gap-4 mb-4 relative z-10">
                <div className="p-3 bg-purple-500/20 rounded-full text-purple-400"><Music size={24}/></div>
                <h4 className="text-xl font-bold whitespace-nowrap">Music & Media</h4>
              </div>
              <motion.p layout className="text-sm text-white/60 line-clamp-2 group-hover:line-clamp-none transition-all relative z-10">
                Curating the perfect playlists to fuel late-night coding and design sessions.
              </motion.p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* 4. The Extras (Languages & Philosophy Bento) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        
        {/* Card A: Communication */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl flex flex-col justify-between"
        >
          <div className="flex items-center gap-4 mb-8">
            <Globe className="text-cyan-400" />
            <h4 className="font-bold">Communication</h4>
          </div>
          
          <div className="flex flex-col gap-4">
            <div>
              <div className="flex justify-between text-xs font-bold text-white/70 mb-2">
                <span>ENGLISH</span>
                <span>FLUENT</span>
              </div>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} whileInView={{ width: "95%" }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }}
                  className="h-full bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-xs font-bold text-white/70 mb-2">
                <span>SINHALA</span>
                <span>NATIVE</span>
              </div>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} whileInView={{ width: "100%" }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.4 }}
                  className="h-full bg-purple-500 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card B: Philosophy */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl flex flex-col justify-center items-center text-center relative overflow-hidden"
        >
          <Quote size={120} className="absolute -top-4 -left-4 text-white/5" />
          <p className="text-lg md:text-xl font-bold leading-relaxed text-white/90 relative z-10">
            "Movement isn't just decoration—<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">it's communication.</span>"
          </p>
        </motion.div>

        {/* Card C: CTA */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-400 p-[1px] rounded-3xl"
        >
          <div className="bg-slate-950 w-full h-full rounded-3xl p-8 flex flex-col justify-center items-center text-center group cursor-pointer overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <h4 className="text-2xl font-black mb-2 relative z-10">Let's Talk</h4>
            <p className="text-white/60 text-sm mb-6 relative z-10">Got a project in mind?</p>
            <div onClick={() => window.open('https://www.fiverr.com/s/bdR7R8k', '_blank')}>
              <MagneticButton className="px-6 py-3 rounded-full bg-white text-slate-950 font-bold text-sm hover:scale-105 transition-transform border-none outline-none z-10 relative">
                Collaborate
              </MagneticButton>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
