import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Briefcase, FileText, Send, Home } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { id: 'home', label: 'HOME', icon: Home, href: '/' },
  { id: 'about', label: 'ABOUT', icon: User, href: '/about' },
  { id: 'experiences', label: 'UX JOURNEYS', icon: Briefcase, href: '/#experiences' },
  { id: 'resume', label: 'RESUME', icon: FileText, href: '/resume' },
  { id: 'contact', label: 'CONTACT', icon: Send, href: '/contact' }
];

export default function BottomNav() {
  const [hoveredItem, setHoveredItem] = useState(null);
  const location = useLocation();
  const activeItem = location.pathname === '/about' ? 'about' : location.pathname === '/resume' ? 'resume' : location.pathname === '/contact' ? 'contact' : (location.hash.replace('#', '') || 'home');

  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100]"
    >
      <motion.nav 
        layout="position"
        className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 flex items-center gap-6 shadow-2xl"
      >
        {navItems.map((item) => {
          const isHovered = hoveredItem === item.id;
          const isActive = activeItem === item.id;
          const Icon = item.icon;

          return (
            <Link
              key={item.id}
              to={item.href}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
              className={`relative flex items-center justify-center px-4 py-2 rounded-full transition-colors cursor-pointer ${
                isActive ? 'bg-cyan-500/20 shadow-[0_0_15px_rgba(34,211,238,0.2)]' : 'hover:bg-white/5'
              }`}
            >
              <motion.div layout="position" className="flex items-center">
                <Icon className={`w-5 h-5 transition-colors ${
                  isHovered || isActive ? 'text-cyan-400' : 'text-slate-400'
                }`} />
                <AnimatePresence>
                  {isHovered && (
                    <motion.span
                      layout="position"
                      initial={{ maxWidth: 0, opacity: 0, paddingLeft: 0 }}
                      animate={{ maxWidth: 150, opacity: 1, paddingLeft: 8 }}
                      exit={{ maxWidth: 0, opacity: 0, paddingLeft: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}
                      className="overflow-hidden whitespace-nowrap text-sm font-semibold text-white"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </Link>
          );
        })}
      </motion.nav>
    </motion.div>
  );
}
