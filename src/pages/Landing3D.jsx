import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Link } from 'react-router-dom';
import ScrambleText from '../components/ScrambleText';
import Scene from '../components/canvas/Scene';

export default function Landing3D() {
  const [mouse, setMouse] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMove = (e) => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="w-screen h-screen overflow-hidden bg-[#1a0524] relative font-inter">
      {/* Precision Pointer */}
      <div 
        className="fixed w-2 h-2 bg-white rounded-full pointer-events-none z-[99999] shadow-[0_0_10px_rgba(255,255,255,1)] mix-blend-difference"
        style={{ left: mouse.x, top: mouse.y, transform: 'translate(-50%, -50%)' }}
      />
      
      {/* 3D Canvas Context */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.5]}>
          <Suspense fallback={null}>
             <Scene />
          </Suspense>
        </Canvas>
      </div>

      {/* 2D UI Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none flex">
        
        {/* Minimalist Sidebar */}
        <div className="w-24 md:w-32 h-full border-r border-white/5 bg-white/5 backdrop-blur-xl flex flex-col items-center py-12 justify-between pointer-events-auto shadow-2xl relative z-20">
           {/* Logo */}
           <div className="font-black text-2xl tracking-tighter text-white rotate-180" style={{ writingMode: 'vertical-rl' }}>
              ASIVIX
           </div>

           {/* Tabs */}
           <div className="flex flex-col gap-12 text-sm font-bold tracking-[0.2em] text-white/50" style={{ writingMode: 'vertical-rl' }}>
              <Link to="/intro" className="text-cyan-400 hover:text-white transition-colors rotate-180">INTRO</Link>
              <Link to="/" className="hover:text-white transition-colors rotate-180">COMPANY</Link>
              <Link to="/about" className="hover:text-white transition-colors rotate-180">SERVICES</Link>
           </div>
           
           <div className="w-12 h-[1px] bg-white/20" />
        </div>

        {/* Main Content Area */}
        <div className="flex-1 p-12 md:p-24 flex flex-col justify-center max-w-5xl">
           <div className="bg-slate-900/40 backdrop-blur-md border border-white/10 p-8 rounded-2xl inline-block mb-6 shadow-2xl pointer-events-auto">
             <h2 className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                System Initialized
             </h2>
             <h1 className="text-4xl md:text-6xl font-black text-white leading-tight">
                <ScrambleText text="A DISTILLED FUSION" speed={25} />
                <br />
                <ScrambleText text="OF ELEMENTS." speed={40} />
             </h1>
             <p className="text-white/60 mt-6 max-w-lg font-medium">
                <ScrambleText 
                  text="Where rigid logic meets fluid aesthetics. I craft immersive digital experiences powered by bleeding-edge technologies and intuitive design architectures." 
                  speed={15} 
                />
             </p>
           </div>
           
           <div className="pointer-events-auto">
             <Link to="/" className="inline-block px-8 py-4 bg-white text-black font-bold tracking-widest text-sm rounded-full hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,255,255,0.3)]">
               ENTER PORTFOLIO
             </Link>
           </div>
        </div>

      </div>
    </div>
  );
}
