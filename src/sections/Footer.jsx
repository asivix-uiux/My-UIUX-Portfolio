import { useState } from 'react';
import { Copy, CheckCircle2 } from 'lucide-react';
import { SiFiverr } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import ScrollReveal from '../components/ScrollReveal';

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const email = "asivixuiux@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="relative bg-slate-950 border-t border-white/5 pt-16 md:pt-24 lg:pt-32 pb-24 md:pb-32 overflow-hidden z-20">
      <ScrollReveal className="container mx-auto px-6 lg:px-12">
        {/* Massive CTA */}
        <div className="flex flex-col items-center justify-center text-center">
          <h2 className="text-4xl md:text-6xl lg:text-8xl font-black tracking-tighter text-white leading-tight">
            LET'S CRAFT SOMETHING<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
              EXTRAORDINARY.
            </span>
          </h2>

          {/* Contact Card (Glassmorphism) */}
          <div 
            onClick={handleCopy}
            className="clickable bg-white/5 backdrop-blur-xl border border-white/10 rounded-full py-4 px-8 flex items-center justify-between w-full max-w-lg mx-auto mt-12 hover:bg-white/10 transition-all cursor-pointer group"
          >
            <span className="text-lg md:text-xl font-medium text-white tracking-wide">
              {email}
            </span>
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 group-hover:bg-cyan-500/20 transition-colors">
              {copied ? (
                <CheckCircle2 className="w-5 h-5 text-cyan-400" />
              ) : (
                <Copy className="w-5 h-5 text-slate-300 group-hover:text-cyan-400 transition-colors" />
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-20 text-slate-400 text-sm gap-6 md:gap-0">
          <p>© 2026 Asitha Jayarathne. All rights reserved.</p>
          
          <div className="flex items-center gap-6 font-medium">
            <a href="https://www.linkedin.com/in/asitha-jayarathne-536131361/" target="_blank" rel="noreferrer" className="clickable hover:text-cyan-400 transition-colors" aria-label="LinkedIn">
              <FaLinkedin className="w-6 h-6" />
            </a>
            <a href="https://www.fiverr.com/s/wkRQzzB" target="_blank" rel="noreferrer" className="clickable hover:text-green-500 transition-colors" aria-label="Fiverr">
              <SiFiverr className="w-7 h-7" />
            </a>
          </div>
        </div>
      </ScrollReveal>
    </footer>
  );
}
