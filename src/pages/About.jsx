import { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { User, Globe, Quote } from 'lucide-react';
import Typewriter from '../components/Typewriter';

const academicChapters = [
  {
    title: "Chapter 1: Computing Fundamentals",
    subjects: ["Introduction to Computing", "Information Systems", "Intro to Computer Networks", "Computer Architecture", "Computer Architecture Lab"]
  },
  {
    title: "Chapter 2: Software Engineering",
    subjects: ["Fundamentals of Programming", "OOP", "Web Development", "Event Driven Programming", "DBMS", "Systems Analysis & Design"]
  },
  {
    title: "Chapter 3: Core Electronics",
    subjects: ["Analogue Electronics", "Analogue Electronics Lab", "Electric Circuit Fundamentals", "Digital Electronics", "Digital Electronics Lab"]
  },
  {
    title: "Chapter 4: Specializations & QA",
    subjects: ["Signal Processing and Data Acquisition", "Signal Processing Lab", "Human Computer Interaction", "Software Project Management", "Software Quality Assurance", "Special Topics in Electronics"]
  }
];

export default function About() {
  const scrollRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start center", "end center"]
  });
  const timelineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const modulesScrollRef = useRef(null);
  const { scrollYProgress: modulesScrollYProgress } = useScroll({
    target: modulesScrollRef,
    offset: ["start center", "end center"]
  });
  const modulesTimelineHeight = useTransform(modulesScrollYProgress, [0, 1], ["0%", "100%"]);

  // 3D Magnetic Tilt Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 30, stiffness: 100, mass: 0.5 };
  
  const smoothRotateXText = useSpring(useTransform(mouseY, [-500, 500], [5, -5]), springConfig);
  const smoothRotateYText = useSpring(useTransform(mouseX, [-500, 500], [-5, 5]), springConfig);
  const smoothRotateXPortrait = useSpring(useTransform(mouseY, [-500, 500], [-3, 3]), springConfig);
  const smoothRotateYPortrait = useSpring(useTransform(mouseX, [-500, 500], [3, -3]), springConfig);

  const handleMouseMove = (e) => {
    const x = e.clientX - window.innerWidth / 2;
    const y = e.clientY - window.innerHeight / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Stagger config & Sweep Reveal
  const cardSweepVariants = {
    hidden: { clipPath: 'inset(0 100% 0 0)' },
    visible: { 
      clipPath: 'inset(0 0% 0 0)',
      transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1], staggerChildren: 0.15, delayChildren: 0.4 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <div className="min-h-screen text-white pt-20 md:pt-32 pb-12 md:pb-20 overflow-x-hidden relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-16 md:gap-32">
      
      {/* 1. Hero / Intro Section */}
      <motion.div 
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial="hidden"
        animate="visible"
        className="relative w-full flex flex-col md:block md:min-h-[500px] gap-6"
        style={{ perspective: 1200 }}
      >
        {/* Portrait Card (Behind) */}
        <motion.div 
          variants={cardSweepVariants}
          style={{ rotateX: smoothRotateXPortrait, rotateY: smoothRotateYPortrait }}
          className="z-10 w-full md:w-[40%] md:absolute right-0 md:right-10 top-0 h-[400px] md:h-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden group shadow-2xl hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] flex items-center justify-center grayscale-[20%] hover:grayscale-0 transition-all duration-700"
        >
          {/* Swirling CSS Background revealed on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[length:200%_200%] animate-gradient bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-400" />
          
          {/* Portrait Image Placeholder */}
          <img loading="lazy" 
            src="/portrait.png" 
            alt="Asivix Profile" 
            className="absolute inset-0 w-full h-full object-cover object-top scale-110 group-hover:scale-125 transition-transform duration-700 ease-out mix-blend-luminosity group-hover:mix-blend-normal"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <div className="absolute inset-0 flex items-center justify-center -z-10 bg-slate-900">
             <User size={64} className="text-white/10" />
          </div>
          
          <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-transparent transition-colors duration-700 pointer-events-none" />
        </motion.div>

        {/* Text Card (Front) */}
        <motion.div 
          variants={cardSweepVariants}
          style={{ rotateX: smoothRotateXText, rotateY: smoothRotateYText }}
          className="bg-slate-900/40 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-shadow duration-500 relative overflow-hidden z-20 w-full md:w-2/3 md:absolute left-0 top-10"
        >
          {/* Subtle gradient blob behind text */}
          <div className="absolute -top-[50%] -left-[20%] w-[80%] h-[150%] bg-cyan-600/20 rounded-full mix-blend-screen filter blur-3xl pointer-events-none" />
          
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 mb-6 relative z-10">
             <div className="clickable px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-cyan-500/30 hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors duration-300 text-xs font-bold tracking-widest text-white/70">SRI LANKA</div>
             <div className="clickable px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-bold tracking-widest text-cyan-400">6+ YEARS EXPERIENCE</div>
          </motion.div>

          <motion.h2 variants={itemVariants} className="text-[6.5vw] sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter mb-6 relative z-10 mt-4 flex flex-row items-center whitespace-nowrap w-full overflow-visible">
            <span className="mr-3 text-white">Hey, I'm</span>
            <Typewriter 
               words={['Asitha Jayarathne.', 'a Product Designer.', 'a Software Engineer.', 'a Frontend Architect.']} 
               className="font-sans not-italic font-black tracking-tighter text-transparent bg-clip-text bg-[length:200%_auto] animate-gradient bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 pr-2 pb-4 pt-2 inline-block leading-relaxed drop-shadow-[0_0_20px_rgba(34,211,238,0.4)]"
            />
          </motion.h2>
          
          <motion.p variants={itemVariants} className="text-lg md:text-xl font-medium leading-relaxed text-white/80 max-w-2xl relative z-10">
            A Senior Product Designer & Developer crafting high-performance digital experiences. I specialize in bridging the gap between strategic, user-centric design and robust architectures, turning complex product visions into intuitive, pixel-perfect realities.
          </motion.p>
        </motion.div>

      </motion.div>

      {/* 2. The Freelancing Career */}
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="relative w-full bg-slate-900/50 backdrop-blur-2xl border border-white/10 p-10 md:p-16 rounded-3xl overflow-hidden group shadow-[0_0_40px_rgba(0,0,0,0.5)]"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-500/20 via-transparent to-transparent opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 pointer-events-none" />
        
        <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
           <Globe className="w-16 h-16 text-cyan-400 mb-8" />
           <h3 className="text-3xl md:text-5xl font-black mb-6">The Freelance Journey</h3>
           <p className="text-lg md:text-xl text-white/70 leading-relaxed font-medium">
             Beyond the classroom, I have built a thriving independent career partnering with global clients. Specializing in UI/UX design and full-stack architecture, I architect and deploy modern, responsive, and performance-optimized applications that blend cutting-edge AI integrations with pixel-perfect aesthetics.
           </p>

           {/* Stats Grid */}
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 mt-12 w-full">
             {[
               { label: 'Rating', value: '5.0 ⭐ (60 Reviews)' },
               { label: 'Status', value: 'Level 2 Seller' },
               { label: 'Response Time', value: '1 Hour Avg.' },
               { label: 'Member Since', value: '2020' },
               { label: 'Languages', value: 'English, French, Spanish, German' }
             ].map((stat, i) => (
               <div key={i} className={`clickable bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col justify-center items-center text-center shadow-xl hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all duration-500 ${i === 4 ? 'col-span-2 md:col-span-1' : ''}`}>
                 <span className="text-xs text-white/50 uppercase tracking-wider mb-2 font-bold">{stat.label}</span>
                 <span className="text-sm md:text-base font-black text-cyan-400">{stat.value}</span>
               </div>
             ))}
           </div>
        </div>
      </motion.div>

      {/* 3. Academic Journey (Scroll Timeline) */}
      <div ref={scrollRef} className="relative w-full flex flex-col md:flex-row gap-12 md:gap-24">
        <div className="md:w-1/3 relative">
          <div className="sticky top-32">
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/50 mb-4 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-white/30" />
              Academic Journey
            </h3>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white drop-shadow-lg">
              The Path of<br/>Logic & Science.
            </h2>
          </div>
          
          <div className="hidden md:block absolute top-[200px] bottom-0 right-0 w-[2px] bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              style={{ height: timelineHeight }} 
              className="w-full bg-cyan-500/50 shadow-[0_0_15px_rgba(34,211,238,0.5)] origin-top"
            />
          </div>
        </div>

        <div className="md:w-2/3 flex flex-col gap-16 md:gap-32 md:pt-48 pb-20">
          {/* Milestone 1 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl relative group"
          >
            <div className="hidden md:block absolute top-1/2 -left-[24px] md:-left-[97px] -translate-y-1/2 w-[97px] h-[2px] bg-white/10 group-hover:bg-cyan-400 transition-colors duration-500 z-0" />
            <div className="hidden md:block absolute top-1/2 -left-[24px] md:-left-[97px] -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 border-slate-900 bg-white/20 group-hover:bg-cyan-400 transition-colors duration-500 z-10" />

            <h4 className="text-2xl font-bold mb-2">University of Kelaniya</h4>
            <p className="text-cyan-400 font-bold mb-4">2024 - Present</p>
            <p className="text-white/70 leading-relaxed font-medium">
              BSc in Physics and Electronics (Computer Studies). A deep dive into full-stack development, Java programming labs, and complex event-driven e-commerce architectures.
            </p>
          </motion.div>

          {/* Milestone 2 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl relative group"
          >
            <div className="hidden md:block absolute top-1/2 -left-[24px] md:-left-[97px] -translate-y-1/2 w-[97px] h-[2px] bg-white/10 group-hover:bg-purple-500 transition-colors duration-500 z-0" />
            <div className="hidden md:block absolute top-1/2 -left-[24px] md:-left-[97px] -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 border-slate-900 bg-white/20 group-hover:bg-purple-500 transition-colors duration-500 z-10" />

            <h4 className="text-2xl font-bold mb-2">St. Anthony's College, Kandy</h4>
            <p className="text-purple-400 font-bold mb-4">2020 - 2023</p>
            <p className="text-white/70 leading-relaxed font-medium">
              GCE A/L: Combined Maths, Information and Communication Technology, Physics. Where my passion extended beyond web dev into pure physics, electronics, MOSFET operation, and thermodynamics.
            </p>
          </motion.div>
        </div>
      </div>

      {/* 4. Subject Skills (Storytelling Timeline) */}
      <div className="w-full flex flex-col gap-12 relative" ref={modulesScrollRef}>
        <div className="flex flex-col items-center mb-16">
           <h3 className="text-sm font-bold uppercase tracking-widest text-white/50 mb-4 flex items-center gap-4">
             <span className="w-8 h-[1px] bg-white/30" />
             Academic Modules
             <span className="w-8 h-[1px] bg-white/30" />
           </h3>
           <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-white drop-shadow-lg text-center">
             The Building Blocks
           </h2>
        </div>

        {/* Central Vertical Dashed Line (Visible mainly on larger screens, shifted left on mobile) */}
        <div className="absolute left-8 md:left-1/2 top-[200px] bottom-10 w-[2px] border-l-2 border-dashed border-slate-800 -translate-x-1/2 z-0" />
        
        {/* Glowing Progress Fill */}
        <div className="absolute left-8 md:left-1/2 top-[200px] bottom-10 w-[2px] -translate-x-1/2 z-0 overflow-hidden">
           <motion.div 
             style={{ height: modulesTimelineHeight }} 
             className="w-full bg-cyan-500 shadow-[0_0_15px_rgba(34,211,238,0.8)] origin-top"
           />
        </div>

        <div className="flex flex-col gap-16 md:gap-32 relative z-10 pb-10">
          {academicChapters.map((chapter, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div key={idx} className={`relative flex items-center w-full ${isEven ? 'justify-end md:justify-start' : 'justify-end'}`}>
                
                {/* Horizontal Dashed Connector */}
                <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-12 lg:w-24 border-t-2 border-dashed border-slate-700 z-0 ${isEven ? 'left-1/2 -translate-x-full' : 'right-1/2 translate-x-full'}`} />
                <div className="md:hidden absolute top-1/2 -translate-y-1/2 left-8 w-12 border-t-2 border-dashed border-slate-700 z-0" />

                {/* Milestone Node (The Circle) */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 rounded-full bg-slate-900 border-2 border-cyan-500 shadow-[0_0_20px_rgba(34,211,238,0.2)] z-20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                   <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-cyan-400 animate-pulse" />
                </div>

                {/* The Card */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-20%" }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className={`w-[calc(100%-5rem)] md:w-[calc(50%-4rem)] lg:w-[calc(50%-6rem)] bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl relative group hover:bg-white/10 transition-colors duration-500 z-10`}
                >
                  <h4 className="text-xl md:text-2xl lg:text-3xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 leading-tight">
                     {chapter.title}
                  </h4>
                  <ul className="flex flex-col gap-4">
                    {chapter.subjects.map((sub, i) => (
                      <li key={i} className="text-white/80 font-medium flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/50 shrink-0 mt-2" />
                        <span className="leading-snug text-sm md:text-base">{sub}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Beyond the Screen (Entertainment & Places Auto-Scrolling Carousels) */}
      <div className="w-full">
         <h3 className="text-sm font-bold uppercase tracking-widest text-white/50 mb-12 flex items-center gap-4">
           <span className="w-8 h-[1px] bg-white/30" />
           Beyond the Screen
         </h3>
         
         <div className="flex flex-col gap-12 w-full overflow-hidden">
            {[
              {
                title: "Movies",
                items: [
                  { name: "Oppenheimer", tags: "Sci-Fi/Drama | ⭐ 8.6", image: "/oppenheimer.jpeg" },
                  { name: "Notebook", tags: "Romance | ⭐ 7.8", image: "/notebook.jpg" },
                  { name: "Pirates of the Caribbean", tags: "Action/Adventure | ⭐ 8.1", image: "/poc.jpg" },
                  { name: "Memento", tags: "Mystery/Thriller | ⭐ 8.4", image: "/memento.png" }
                ]
              },
              {
                title: "TV Series",
                items: [
                  { name: "Banshee", tags: "Action/Crime | ⭐ 8.4", image: "/banshee.jpg" },
                  { name: "Game of Thrones", tags: "Fantasy/Drama | ⭐ 9.2", image: "/got.jpg" },
                  { name: "Vikings", tags: "Historical/Action | ⭐ 8.5", image: "/vikings.jpg" },
                  { name: "Breaking Bad", tags: "Crime/Drama | ⭐ 9.5", image: "/bb.jpg" }
                ]
              },
              {
                title: "Sports",
                items: [
                  { name: "Cricket", tags: "Team Sport | 🏏", image: "/cricket.jpg" },
                  { name: "Football", tags: "Team Sport | ⚽", image: "/football.jpg" },
                  { name: "Tennis", tags: "Racquet Sport | 🎾", image: "/tennis.jpg" }
                ]
              }
            ].map((section, idx) => (
              <div key={idx} className="relative flex flex-col gap-6">
                <h4 className="text-2xl md:text-3xl font-black text-white/90 pl-4 border-l-4 border-cyan-400">{section.title}</h4>
                
                {/* Marquee Wrapper with fading edges */}
                <div 
                  className="flex overflow-hidden relative w-full h-[180px] md:h-[220px]"
                  style={{ WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}
                >
                  <motion.div 
                    className="flex gap-6 absolute left-0"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ ease: "linear", duration: 35 + (idx * 10), repeat: Infinity }}
                    style={{ width: "max-content" }}
                  >
                    {/* Double the array for seamless infinite scrolling */}
                    {[...section.items, ...section.items, ...section.items, ...section.items].map((item, i) => (
                      <div key={i} className="clickable w-[280px] md:w-[350px] h-[180px] md:h-[220px] bg-slate-900 border border-white/10 rounded-3xl p-6 flex flex-col justify-end relative overflow-hidden group hover:border-cyan-500/30 hover:shadow-[0_0_30px_rgba(34,211,238,0.1)] transition-all duration-500 cursor-pointer">
                         {/* Dynamic Background Image */}
                         <img 
                           src={item.image} 
                           alt={item.name} 
                           className="absolute inset-0 w-full h-full object-cover z-0 group-hover:scale-110 transition-transform duration-700"
                           loading="lazy"
                         />
                         
                         {/* Critical Gradient Overlay for Readability */}
                         <div className="absolute inset-0 bg-gradient-to-t from-[#030305] via-[#030305]/60 to-transparent z-10" />
                         
                         <div className="relative z-20 flex flex-col gap-3">
                            <span className="text-xs font-bold px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full w-max text-cyan-400 border border-white/10 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/30 transition-colors">
                              {item.tags}
                            </span>
                            <h5 className="text-xl md:text-2xl font-black text-white leading-tight drop-shadow-md">{item.name}</h5>
                         </div>
                      </div>
                    ))}
                  </motion.div>
                </div>
              </div>
            ))}
         </div>
      </div>

      {/* 6. Language Capabilities & Philosophy */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
        {/* Language Capabilities */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-3xl flex flex-col justify-between shadow-2xl">
          <div className="flex items-center gap-4 mb-8">
            <Globe className="text-cyan-400 w-8 h-8" />
            <h4 className="text-3xl font-bold">Linguistics</h4>
          </div>
          
          <div className="flex flex-wrap gap-4 mt-auto">
            {[
              { lang: "Sinhala", level: "Native", color: "text-purple-400 bg-purple-500/10 border-purple-500/20" },
              { lang: "English", level: "Fluent", color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20" },
              { lang: "French", level: "Basic", color: "text-white/60 bg-white/5 border-white/10" },
              { lang: "Spanish", level: "Basic", color: "text-white/60 bg-white/5 border-white/10" },
              { lang: "German", level: "Basic", color: "text-white/60 bg-white/5 border-white/10" }
            ].map((lang, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, damping: 20, delay: idx * 0.1 }}
                className={`flex items-center gap-3 px-5 py-3 rounded-full border ${lang.color}`}
              >
                <span className="font-bold text-base">{lang.lang}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-50" />
                <span className="text-sm font-medium opacity-80">{lang.level}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Philosophy */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 p-12 rounded-3xl flex flex-col justify-center items-center text-center relative overflow-hidden shadow-2xl"
        >
          <Quote size={160} className="absolute -top-8 -left-8 text-white/5" />
          <p className="text-3xl md:text-4xl font-black leading-relaxed text-white relative z-10">
            "Movement isn't just decoration—<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-400">it's communication.</span>"
          </p>
        </motion.div>
      </div>

    </div>
  );
}
