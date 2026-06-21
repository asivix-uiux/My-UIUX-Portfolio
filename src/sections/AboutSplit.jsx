import { motion } from 'framer-motion';
import { Code2, Activity, Terminal, Layers, Box, Zap } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';

const bentoCapabilities = [
  {
    title: "Frontend Engineering",
    desc: "Building robust, scalable, and pixel-perfect architectures using modern frameworks.",
    icon: Code2,
    hoverTheme: "group-hover:border-cyan-400 group-hover:shadow-[0_0_40px_rgba(34,211,238,0.4)]",
    iconColor: "group-hover:text-cyan-400"
  },
  {
    title: "Motion Design",
    desc: "Choreographing fluid, physics-based micro-interactions that elevate UX.",
    icon: Activity,
    hoverTheme: "group-hover:border-fuchsia-500 group-hover:shadow-[0_0_40px_rgba(217,70,239,0.4)]",
    iconColor: "group-hover:text-fuchsia-500"
  },
  {
    title: "Creative Coding",
    desc: "Blending logic and art to create generative visuals and unique web experiences.",
    icon: Terminal,
    hoverTheme: "group-hover:border-orange-500 group-hover:shadow-[0_0_40px_rgba(249,115,22,0.4)]",
    iconColor: "group-hover:text-orange-500"
  },
  {
    title: "UI/UX Design",
    desc: "Crafting intuitive, user-centric interfaces focusing on aesthetic perfection.",
    icon: Layers,
    hoverTheme: "group-hover:border-indigo-500 group-hover:shadow-[0_0_40px_rgba(99,102,241,0.4)]",
    iconColor: "group-hover:text-indigo-500"
  },
  {
    title: "WebGL & 3D",
    desc: "Bringing the browser to life with immersive, high-performance 3D environments.",
    icon: Box,
    hoverTheme: "group-hover:border-rose-500 group-hover:shadow-[0_0_40px_rgba(244,63,94,0.4)]",
    iconColor: "group-hover:text-rose-500"
  },
  {
    title: "Performance",
    desc: "Lightning-fast load times and silky-smooth 60fps rendering across devices.",
    icon: Zap,
    hoverTheme: "group-hover:border-lime-400 group-hover:shadow-[0_0_40px_rgba(163,230,53,0.4)]",
    iconColor: "group-hover:text-lime-400"
  }
];

export default function AboutSplit() {
  return (
    <section className="relative py-32 px-4 md:px-8 w-full min-h-screen overflow-hidden flex flex-col items-center">
      
      {/* 1. Fluid Colorful Gradient Background (Aurora/Mesh) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 [mask-image:linear-gradient(to_bottom,transparent_0%,black_15%,black_85%,transparent_100%)] -webkit-[mask-image:linear-gradient(to_bottom,transparent_0%,black_15%,black_85%,transparent_100%)]">
        {/* Animated Orbs */}
        <div className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] bg-purple-600/40 rounded-full mix-blend-screen filter blur-3xl animate-blob" />
        <div className="absolute top-[20%] -right-[10%] w-[40vw] h-[40vw] bg-pink-500/40 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute -bottom-[20%] left-[20%] w-[60vw] h-[60vw] bg-cyan-400/30 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-4000" />
        
        {/* SVG Noise Texture Overlay for tactile feel */}
        <div className="absolute inset-0 opacity-[0.05] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
      </div>

      <div className="w-full max-w-7xl mx-auto flex flex-col relative z-10">
        
        {/* 2 & 3. Main Typography & Glassmorphism Intro Card */}
        <div className="relative w-full mb-12 mt-16 flex flex-col xl:flex-row items-start xl:items-end justify-between gap-12 xl:gap-8">
          <h2 className="text-[18vw] md:text-[14vw] xl:text-[10vw] font-black tracking-tighter leading-[0.8] uppercase flex flex-col items-start cursor-default group z-0">
            <span className="text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.8)] md:[-webkit-text-stroke:4px_rgba(255,255,255,0.8)] group-hover:[-webkit-text-stroke:transparent] group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-pink-500 group-hover:via-purple-500 group-hover:to-cyan-400 transition-all duration-700 bg-[length:200%_auto] animate-gradient">
              THE MIND
            </span>
            <span className="text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
              BEHIND
            </span>
          </h2>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", bounce: 0.2, duration: 1 }}
            className="z-20 w-full md:w-[80%] xl:w-[45%] xl:mb-4 bg-white/10 backdrop-blur-2xl border border-white/20 p-8 md:p-10 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
          >
            <p className="text-lg md:text-xl font-medium leading-relaxed text-white drop-shadow-md mb-6">
              I am a digital artisan specializing in motion-rich, high-performance web experiences. 
              My approach blends rigorous engineering with avant-garde aesthetics.
            </p>
            <p className="text-base md:text-lg text-white/80 font-medium">
              I believe that interaction is the core of memorable digital products. Movement isn't just decoration—it's communication.
            </p>
          </motion.div>
        </div>

        {/* 4. Capabilities (Creative Bento Box / Pill Grid) */}
        <div className="w-full mt-8 md:mt-12">
          <h3 className="text-sm font-bold uppercase tracking-widest text-white/70 mb-12 flex items-center gap-4">
            <span className="w-12 h-[1px] bg-white/30"></span>
            Capabilities Core
            <span className="flex-1 h-[1px] bg-white/10"></span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bentoCapabilities.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.03, rotate: idx % 2 === 0 ? 1 : -1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`relative overflow-hidden p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 transition-all duration-500 group cursor-default flex flex-col gap-6 ${item.hoverTheme}`}
              >
                <div className="flex justify-between items-start">
                  <div className={`p-4 rounded-2xl bg-white/5 border border-white/10 transition-colors duration-500 ${item.iconColor}`}>
                    <item.icon size={32} strokeWidth={1.5} className="text-white group-hover:text-current transition-colors duration-500" />
                  </div>
                  <span className="text-white/20 font-black text-4xl group-hover:text-white/40 transition-colors duration-500">
                    0{idx + 1}
                  </span>
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-white mb-3">
                    {item.title}
                  </h4>
                  <p className="text-white/60 font-medium leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 5. Call to Action ("GET IN TOUCH" Blob Button) */}
        <div className="mt-40 mb-20 flex justify-center w-full">
          <div onClick={() => window.open('https://www.fiverr.com/s/bdR7R8k', '_blank')}>
            <MagneticButton className="relative flex items-center justify-center w-48 h-48 rounded-full group cursor-pointer border-none outline-none">
              {/* Spinning vibrant gradient background */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-400 group-hover:animate-spin-slow transition-transform duration-700 ease-in-out group-hover:scale-110 shadow-[0_0_40px_rgba(217,70,239,0.5)]"></div>
              {/* Inner glass layer */}
              <div className="absolute inset-1 rounded-full bg-slate-950/40 backdrop-blur-sm border border-white/20 group-hover:bg-transparent transition-colors duration-500"></div>
              {/* Crisp Text */}
              <span className="relative z-10 text-white font-black uppercase tracking-[0.2em] text-sm text-center">
                Get In<br/>Touch
              </span>
            </MagneticButton>
          </div>
        </div>
      </div>
      

      {/* Global CSS for Blob Animations & Gradient Sweeps if not present in index.css */}
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 10s infinite alternate cubic-bezier(0.4, 0, 0.2, 1);
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
