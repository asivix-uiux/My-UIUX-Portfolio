import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { MapPin, FileText, CheckCircle2, X, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ExperienceLayout({
  companyName = "Company",
  role = "Senior Designer",
  duration = "1yr",
  location = "USA",
  focus = "UI/UX",
  description = <p className="text-lg text-slate-400 leading-relaxed">This is where websites, brands and digital products are built for ambitious companies.</p>,
  logo = null,
  image = "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1400&auto=format&fit=crop",
  address = "Weidenstraße 58\n46395 Bocholt",
  coords = "51.8336° N • 6.6131° E",
  headingRegular = "Architecting the core of",
  headingCompany = "Company",
  headingAccent = "",
  industryLabel = "IT SERVICES & IT CONSULTING",
  testimonial = null,
  globalFootprint = null,
  hasCredential = false,
  credentialLink = "#",
  credentialText = "View Recommendation Letter"
}) {
  const [copied, setCopied] = useState(false);
  const [isPdfOpen, setIsPdfOpen] = useState(false);

  const handleCredentialClick = (e) => {
    e.preventDefault();
    if (credentialLink.startsWith('http')) {
      window.open(credentialLink, '_blank');
    } else if (credentialLink !== "#") {
      setIsPdfOpen(true);
    } else {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  useEffect(() => {
    if (isPdfOpen) {
      document.body.style.cursor = 'auto';
      document.body.classList.add('hide-custom-cursor'); 
    } else {
      document.body.style.cursor = 'none';
      document.body.classList.remove('hide-custom-cursor');
    }
    
    return () => {
      document.body.style.cursor = 'none';
      document.body.classList.remove('hide-custom-cursor');
    };
  }, [isPdfOpen]);

  return (
    <section className="w-full max-w-7xl mx-auto py-24 px-6 md:px-12 bg-transparent relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* LEFT COLUMN: Visual Presentation */}
        <div className="relative w-full h-[500px] lg:h-[700px] rounded-[2rem] overflow-hidden bg-slate-900 shadow-2xl">
          <img loading="lazy" 
            src={image} 
            alt={`${companyName} office`} 
            className="object-cover w-full h-full opacity-80 transition-transform duration-700 hover:scale-105"
          />
          
          {/* Info Overlay Card */}
          <div className="absolute bottom-6 left-6 bg-black/50 backdrop-blur-md border border-white/10 p-6 rounded-2xl max-w-xs shadow-2xl">
            {logo && (
              <img loading="lazy" 
                src={logo} 
                alt={`${companyName} logo`} 
                className="w-16 h-16 rounded-lg object-contain bg-white/5 p-2 mb-4 border border-white/10" 
              />
            )}
            <div className="flex items-center gap-3 mb-4">
              <h4 className="text-white font-bold text-lg">{companyName}</h4>
              <span className="text-[10px] tracking-widest text-slate-500 uppercase border-l border-white/20 pl-3">
                {industryLabel}
              </span>
            </div>
            
            <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line mb-6">
              {address}
            </p>
            
            <div className="flex items-center gap-2 text-[#a3e635]">
              <MapPin size={14} />
              <span className="text-xs font-mono tracking-widest uppercase opacity-80">
                {coords}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Content & Typography */}
        <div className="flex flex-col">
          
          <h2 className="text-4xl lg:text-6xl font-black text-white leading-tight">
            {headingRegular} <span className="italic text-cyan-400">{headingCompany}</span>
            {headingAccent && ` was my `}
            {headingAccent && <span className="text-[#a3e635] italic font-serif tracking-wide">{headingAccent}</span>}
          </h2>
          
          <div className="mt-6 max-w-lg">
            {description}
          </div>

          {/* Testimonial Card */}
          {testimonial && (
            <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 p-6 rounded-2xl relative mt-8 max-w-lg overflow-hidden">
              <Quote className="text-white/5 w-16 h-16 absolute top-4 right-4 z-0 pointer-events-none" />
              <p className="text-slate-300 italic text-sm md:text-base leading-relaxed relative z-10 pr-12">
                {testimonial.quote}
              </p>
              <div className="flex items-center gap-4 mt-6 relative z-10">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/10 shrink-0">
                  <img loading="lazy" src={testimonial.authorImage} alt={testimonial.authorName} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-bold text-sm">{testimonial.authorName}</span>
                  <span className="text-cyan-400 text-xs font-medium">{testimonial.authorTitle}</span>
                </div>
              </div>
            </div>
          )}

          {/* Global Footprint Tag Cloud */}
          {globalFootprint && (
            <div className="mt-8 w-full max-w-xl relative">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Global Client Footprint</h4>
              <div className="flex flex-wrap items-center gap-3">
                {globalFootprint.map((country, idx) => (
                  <motion.div
                    key={idx}
                    animate={{ y: [0, -8, 0] }}
                    transition={{ 
                      duration: Math.random() * 2 + 3, 
                      repeat: Infinity, 
                      ease: "easeInOut", 
                      delay: Math.random() * 2 
                    }}
                    whileHover={{ scale: 1.1, zIndex: 10 }}
                    className="flex items-center gap-3 px-5 py-2.5 bg-slate-900/50 backdrop-blur-md border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-900/20 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] rounded-full text-sm font-medium text-slate-300 transition-colors cursor-default"
                  >
                    <img loading="lazy" src={`https://flagcdn.com/w40/${country.code}.png`} alt={country.name} className="w-5 h-auto rounded-sm" />
                    <span>{country.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 border-t border-white/10">
            
            <div className="flex flex-col">
              <span className="text-[10px] tracking-widest text-slate-500 uppercase">ROLE</span>
              <span className="text-lg font-bold text-white mt-1">{role}</span>
            </div>
            
            <div className="flex flex-col">
              <span className="text-[10px] tracking-widest text-slate-500 uppercase">DURATION</span>
              <span className="text-lg font-bold text-white mt-1">{duration}</span>
            </div>
            
            <div className="flex flex-col">
              <span className="text-[10px] tracking-widest text-slate-500 uppercase">LOCATION</span>
              <span className="text-lg font-bold text-white mt-1">{location}</span>
            </div>
            
            <div className="flex flex-col">
              <span className="text-[10px] tracking-widest text-slate-500 uppercase">FOCUS</span>
              <span className="text-lg font-bold text-white mt-1">{focus}</span>
            </div>

          </div>

          {/* Credential Button */}
          {hasCredential && (
            <button 
              onClick={handleCredentialClick}
              className="mt-10 flex items-center gap-3 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-white font-medium transition-all cursor-pointer w-fit"
            >
              {copied ? <CheckCircle2 size={18} className="text-emerald-400" /> : <FileText size={18} />}
              <span>{copied ? "Link Copied!" : credentialText}</span>
            </button>
          )}
        </div>

      </div>

      {/* PDF Viewer Modal */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {isPdfOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 md:p-12"
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="relative w-full max-w-5xl h-[80vh] md:h-[90vh] bg-slate-900 rounded-3xl border border-white/10 overflow-hidden flex flex-col shadow-[0_0_100px_rgba(0,0,0,0.8)]"
              >
                <div className="flex justify-between items-center p-4 border-b border-white/10 bg-slate-900/50 backdrop-blur-md">
                  <h3 className="text-white font-semibold text-lg tracking-wide">
                    Recommendation Letter - {companyName}
                  </h3>
                  <button 
                    onClick={() => setIsPdfOpen(false)}
                    className="p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>
                <iframe 
                  src={credentialLink} 
                  className="w-full flex-1 bg-slate-800 cursor-auto" 
                  title={`Recommendation Letter - ${companyName}`}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
