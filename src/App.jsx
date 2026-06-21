import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import Preloader from './components/Preloader';
import AnimatedBackground from './components/AnimatedBackground';
import CustomCursor from './components/CustomCursor';
import FluidDistortionCursor from './components/FluidDistortionCursor';
import BottomNav from './components/BottomNav';
import FiverrWidget from './components/FiverrWidget';
import Home from './pages/Home';
import About from './pages/About';
import Resume from './pages/Resume';
import Contact from './pages/Contact';
import Landing3D from './pages/Landing3D';

function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
}

function AppContent() {
  const [isPreloaderDone, setIsPreloaderDone] = useState(false);
  const location = useLocation();
  const isIntro = location.pathname === '/intro';

  useEffect(() => {
    // Don't initialize Lenis on the 3D Intro page to prevent scroll hijacking conflicts
    if (isIntro) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [isIntro]);

  return (
    <div className={`min-h-screen text-white relative overflow-x-hidden ${isIntro ? 'bg-[#1a0524]' : ''}`}>
      <ScrollToTop />
      {!isIntro && <Preloader onComplete={() => setIsPreloaderDone(true)} />}
      {!isIntro && <FluidDistortionCursor />}
      {!isIntro && <CustomCursor />}
      {!isIntro && <AnimatedBackground />}
      {!isIntro && <FiverrWidget />}
      {!isIntro && <BottomNav />}
      
      <Routes>
        <Route path="/" element={<Home isPreloaderDone={isPreloaderDone} />} />
        <Route path="/about" element={<About />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/intro" element={<Landing3D />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
