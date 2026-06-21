import { useState, useEffect, useRef, useMemo, lazy, Suspense, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
const Globe = lazy(() => import('react-globe.gl'));
import { Star } from 'lucide-react';
import * as THREE from 'three';
import { clientReviews, COUNTRY_COORDS, COUNTRY_ISOS, getCleanCountryName } from '../data/reviews';

const Marker = ({ data }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isTopHalf, setIsTopHalf] = useState(false);
  const anchorRef = useRef(null);
  const tooltipRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    if (isHovered) {
      const updatePosition = () => {
        if (anchorRef.current && tooltipRef.current) {
          const rect = anchorRef.current.getBoundingClientRect();
          
          // Dynamic Vertical Positioning logic
          // Threshold of 350px from top to protect the "GLOBAL REACH" header
          const flipThreshold = 350; 
          setIsTopHalf(rect.top < flipThreshold);
          
          // Apply exact coordinates to the Portal tooltip
          tooltipRef.current.style.left = `${rect.left}px`;
          tooltipRef.current.style.top = `${rect.top}px`;
        }
        rafRef.current = requestAnimationFrame(updatePosition);
      };
      updatePosition();
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isHovered]);

  const review = data.reviews[0]; // Assuming taking the first review for the popup

  return (
    <div className="relative flex justify-center items-center pointer-events-none" style={{ width: 0, height: 0 }} ref={anchorRef}>
      
      {/* Invisible bounding sphere/hit-box for stable hover event */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full cursor-pointer pointer-events-auto"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      />
      
      {/* The physical dot */}
      <div 
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-cyan-400 rounded-full shadow-[0_0_20px_rgba(34,211,238,1)] border-2 border-[#05050A] transition-transform duration-300 pointer-events-none ${
          isHovered ? 'scale-150' : 'animate-pulse'
        }`}
      />

      {/* The dynamically flipped Tooltip via React Portal */}
      {isHovered && createPortal(
        <div 
          ref={tooltipRef}
          className="fixed z-[10000] pointer-events-none"
          style={{ 
            // Position origin for smooth Framer Motion scaling
            transformOrigin: isTopHalf ? 'top center' : 'bottom center'
          }}
        >
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: isTopHalf ? 10 : -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: isTopHalf ? 10 : -10 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              // Flip the margin direction dynamically
              className={`absolute left-1/2 -translate-x-1/2 ${
                isTopHalf 
                  ? 'top-full mt-4' 
                  : 'bottom-full mb-4'
              }`}
            >
              <div className="bg-slate-900/40 backdrop-blur-2xl border border-white/10 p-5 rounded-2xl w-[280px] md:w-[320px] shadow-[0_8px_32px_rgba(0,0,0,0.4)] flex flex-col gap-3">
                
                {/* Header (Username, Country, Stars) */}
                <div className="flex flex-col border-b border-white/10 pb-3">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-cyan-400 font-semibold uppercase tracking-wider text-xs">
                      @{review?.name || "Client"}
                    </span>
                    <div className="flex gap-[2px] text-yellow-400">
                      {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                    </div>
                  </div>
                  
                  <h3 className="text-sm font-black text-white uppercase flex items-center leading-none m-0">
                    {data.country}
                    {data.isoCode && (
                      <img loading="lazy" 
                        src={`https://flagcdn.com/w40/${data.isoCode}.png`} 
                        alt={`${data.country} flag`}
                        className="w-4 h-auto rounded-[2px] shadow-sm ml-2 inline-block"
                      />
                    )}
                  </h3>
                </div>

                {/* Review Text */}
                <div className="text-slate-300 italic text-xs leading-relaxed line-clamp-4">
                  "{review?.review || "An amazing experience working with this studio."}"
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>,
        document.body
      )}
    </div>
  );
};

export default function GlobalReach() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const globeEl = useRef();
  const cloudsRafRef = useRef();

  const globeData = useMemo(() => {
    const grouped = clientReviews.reduce((acc, review) => {
      const country = getCleanCountryName(review.country);
      if (!acc[country]) acc[country] = [];
      acc[country].push(review);
      return acc;
    }, {});

    return Object.keys(grouped).map(country => {
      return {
        country,
        isoCode: COUNTRY_ISOS[country],
        lat: COUNTRY_COORDS[country]?.[1] || 0,
        lng: COUNTRY_COORDS[country]?.[0] || 0,
        reviews: grouped[country]
      };
    }).filter(d => d.lat !== 0 && d.lng !== 0);
  }, []);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    return () => {
      if (cloudsRafRef.current) {
        cancelAnimationFrame(cloudsRafRef.current);
      }
    };
  }, []);

  const onGlobeReady = () => {
    const globe = globeEl.current;
    if (!globe) return;
    
    globe.controls().autoRotate = false;

    const CLOUDS_ALT = 0.004;
    const CLOUDS_ROTATION_SPEED = -0.006; 
    
    const textureLoader = new THREE.TextureLoader();
    textureLoader.load('//unpkg.com/three-globe/example/img/earth-clouds10k.png', (cloudsTexture) => {
      const clouds = new THREE.Mesh(
        new THREE.SphereGeometry(globe.getGlobeRadius() * (1 + CLOUDS_ALT), 75, 75),
        new THREE.MeshPhongMaterial({ map: cloudsTexture, transparent: true })
      );
      globe.scene().add(clouds);

      const rotateClouds = () => {
        clouds.rotation.y += CLOUDS_ROTATION_SPEED * Math.PI / 180;
        cloudsRafRef.current = requestAnimationFrame(rotateClouds);
      };
      rotateClouds();
    });
  };

  const htmlElement = useCallback(d => {
    const el = document.createElement('div');
    const root = createRoot(el);
    root.render(<Marker data={d} />);
    return el;
  }, []);

  return (
    <section className="pt-24 pb-12 relative z-10 flex flex-col items-center justify-start min-h-screen overflow-hidden" id="experiences">
      
      {/* Top-Left Header with extremely high Z-index to always stay above tooltips as a fallback */}
      <div className="absolute top-12 left-8 md:top-20 md:left-20 z-[20000] text-left flex flex-col items-start pointer-events-none">
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter text-white [text-shadow:_0_0_40px_rgba(255,255,255,0.8)]">
          GLOBAL REACH
        </h2>
        <p className="mt-4 text-slate-300 font-medium tracking-widest uppercase text-sm md:text-base drop-shadow-lg">
          Drag to Rotate &bull; Scroll to Zoom &bull; Hover to Explore
        </p>
      </div>

      <div className="relative h-[600px] w-full overflow-hidden rounded-3xl max-w-[1400px] mx-auto mt-32 md:mt-0 z-0 pointer-events-none">
        
        <div className="absolute inset-0 overflow-hidden z-0 [mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)] pointer-events-auto">
          <div className="absolute bottom-0 left-0 w-full flex justify-center cursor-grab active:cursor-grabbing translate-y-[35%] md:translate-y-[45%]">
            {useMemo(() => (
              <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-cyan-400 font-bold tracking-widest uppercase">Initializing Earth...</div>}>
                <Globe
                  ref={globeEl}
                  width={windowWidth < 1400 ? windowWidth : 1400}
                  height={windowWidth < 768 ? 700 : 900}
                  backgroundColor="rgba(0,0,0,0)"
                  globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                  bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                  showAtmosphere={true}
                  atmosphereColor="#3b82f6"
                  atmosphereAltitude={0.15}
                  onGlobeReady={onGlobeReady}
                  htmlElementsData={globeData}
                  htmlElement={htmlElement}
                />
              </Suspense>
            ), [windowWidth, globeData, htmlElement])}
          </div>
        </div>

      </div>
    </section>
  );
}
