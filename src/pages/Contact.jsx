import React from 'react';
import { MapPin, Phone, Mail, ThumbsUp } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import BlurZoomReveal from '../components/BlurZoomReveal';

const ContactBlock = ({ icon: Icon, label, value, isLink, linkHref }) => (
  <div className="clickable flex items-start gap-6 group">
    <div className="w-14 h-14 rounded-full border border-slate-700/50 flex items-center justify-center shrink-0 group-hover:border-cyan-500/50 transition-colors shadow-lg">
      <Icon className="text-slate-400 w-6 h-6 group-hover:text-cyan-400 transition-colors" />
    </div>
    <div className="flex flex-col">
      <h3 className="text-2xl font-semibold mb-2">{label}</h3>
      {isLink ? (
        <a href={linkHref} className="clickable text-slate-400 text-lg hover:text-cyan-400 transition-colors">
          {value}
        </a>
      ) : (
        <p className="text-slate-400 text-lg">{value}</p>
      )}
    </div>
  </div>
);

export default function Contact() {
  // Generate a 10x5 grid of dots
  const dots = Array.from({ length: 50 }, (_, i) => i);

  return (
    <div className="min-h-screen bg-transparent text-white relative overflow-hidden font-sans p-4 sm:p-8 md:p-16 lg:p-24 flex items-center w-full">
      
      {/* Ambient Background Glows */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-gradient-to-tr from-rose-500/20 to-emerald-500/20 blur-[100px] rounded-full pointer-events-none" />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 max-w-7xl mx-auto relative z-10 w-full pt-12 md:pt-0">
        
        {/* Left Column */}
        <div className="flex flex-col justify-center">
          <BlurZoomReveal>
            <h1 className="text-5xl md:text-6xl lg:text-8xl font-bold tracking-tight mb-12 lg:mb-16 leading-[1.1]">
              Get in<br />touch.
            </h1>

            {/* Decorative Dot Grid */}
            <div className="grid grid-cols-10 gap-x-4 gap-y-3 w-fit mb-12 lg:mb-16 opacity-70">
              {dots.map((dot) => (
                <div key={dot} className="w-1.5 h-1.5 bg-white/20 rounded-full" />
              ))}
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mt-12 lg:mt-16 leading-[1.1]">
              Start a<br />conversation.
            </h2>
          </BlurZoomReveal>
        </div>

        {/* Right Column (Contact Info) */}
        <div className="flex flex-col justify-center mt-4 lg:mt-0 lg:pl-12">
          <BlurZoomReveal delay={0.2}>
            <div className="flex flex-col gap-12">
              
              <ContactBlock 
                icon={MapPin} 
                label="Address" 
                value="Kandy, Sri Lanka" 
              />
              
              <ContactBlock 
                icon={Phone} 
                label="Phone" 
                value="+94717443188" 
              />
              
              <ContactBlock 
                icon={Mail} 
                label="Mail" 
                value="asivixuiux@gmail.com" 
                isLink={true}
                linkHref="mailto:asivixuiux@gmail.com"
              />
              
              {/* Socials Block */}
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-full border border-slate-700/50 flex items-center justify-center shrink-0 group-hover:border-cyan-500/50 transition-colors">
                  <ThumbsUp className="text-slate-400 w-6 h-6 group-hover:text-cyan-400 transition-colors" />
                </div>
                <div className="flex flex-col">
                  <h3 className="text-2xl font-semibold mb-4">Follow Us</h3>
                  <div className="flex items-center gap-4">
                    <a href="https://www.linkedin.com/in/asitha-jayarathne-536131361/" target="_blank" rel="noopener noreferrer" className="clickable w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 hover:bg-cyan-400 hover:text-white transition-all shadow-lg">
                      <FaLinkedin size={18} />
                    </a>
                    <a href="https://www.fiverr.com/s/wkRQzzB" target="_blank" rel="noopener noreferrer" className="clickable w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 hover:bg-[#1dbf73] hover:text-white transition-all shadow-lg">
                      <span className="font-black text-xl leading-none mt-1">fi</span>
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </BlurZoomReveal>
        </div>

      </div>
    </div>
  );
}
