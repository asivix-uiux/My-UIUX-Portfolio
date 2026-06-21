import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const categories = [
  {
    id: 'frontend',
    title: 'Front-End',
    description: 'Front-end engineering bridges the gap between design and interactive functionality, relying heavily on modern frameworks, build tools, and AI assistants.',
    tools: ['React', 'Vue.js', 'Angular', 'Svelte', 'SolidJS', 'Next.js', 'Nuxt', 'SvelteKit', 'Astro', 'Tailwind CSS', 'Sass', 'CSS Modules', 'Styled Components', 'Radix UI', 'Redux', 'Zustand', 'Pinia', 'React Context', 'Vite', 'Webpack', 'Turbopack', 'esbuild', 'Jest', 'Cypress', 'Playwright', 'Vitest', 'GitHub Copilot', 'Cursor', 'Tabnine', 'Claude Code']
  },
  {
    id: 'uiux',
    title: 'UI/UX',
    description: 'UI/UX tools focus on wireframing, high-fidelity interface design, and understanding user behavior through research and testing.',
    tools: ['Figma', 'Sketch', 'Adobe XD', 'Penpot', 'Balsamiq', 'Whimsical', 'Uizard', 'ProtoPie', 'UXPin', 'Marvel', 'Maze', 'UserTesting', 'Hotjar', 'Lookback', 'Optimal Workshop', 'UX Pilot', 'Moonchild AI', 'Visily']
  },
  {
    id: 'product',
    title: 'Product Design',
    description: 'Product design encompasses the broader strategy, cross-functional ideation, documentation, and bridging the gap between design and live code.',
    tools: ['Miro', 'FigJam', 'Mural', 'Storybook', 'Zeroheight', 'Zeplin', 'Supernova', 'Notion', 'Webflow', 'Framer', 'Bubble', 'Lovable', 'Mixpanel', 'Amplitude', 'PostHog', 'LogRocket', 'Linear', 'Jira', 'Asana']
  },
  {
    id: 'animation',
    title: 'Animation',
    description: 'Animation tools are split between web-native motion libraries for interfaces and standalone software for complex motion graphics and 3D modeling.',
    tools: ['GSAP', 'Framer Motion', 'LottieFiles', 'Anime.js', 'React Spring', 'Rive', 'Adobe After Effects', 'Spine 2D', 'Blender', 'Spline', 'Three.js', 'Cinema 4D']
  }
];

// Map complex names to explicit Simple Icons slugs.
const slugMap = {
  'Vue.js': 'vuedotjs',
  'Next.js': 'nextdotjs',
  'Nuxt': 'nuxtdotjs',
  'Node.js': 'nodedotjs',
  'Tailwind CSS': 'tailwindcss',
  'CSS Modules': 'cssmodules',
  'Styled Components': 'styledcomponents',
  'Radix UI': 'radixui',
  'GitHub Copilot': 'githubcopilot',
  'Adobe XD': 'adobexd',
  'Framer Motion': 'framer',
  'React Spring': 'react',
  'Adobe After Effects': 'adobeaftereffects',
  'Three.js': 'threedotjs',
  'Cinema 4D': 'cinema4d',
  'Anime.js': 'animejs',
  'GSAP': 'greensock',
  'Zustand': 'pmndrs',
  'FigJam': 'figma'
};

const getSlug = (toolName) => {
  if (slugMap[toolName]) return slugMap[toolName];
  // Basic fallback normalization for simple icons
  return toolName.toLowerCase().replace(/[\s.]/g, '');
};

export default function TechStack() {
  const [activeTab, setActiveTab] = useState(categories[0].id);

  const activeCategory = categories.find(c => c.id === activeTab);

  return (
    <section className="relative py-24 md:py-32 flex flex-col items-center justify-start min-h-screen overflow-hidden">
      
      {/* Massive Background Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <h1 className="text-[15vw] md:text-[20vw] font-black text-white/[0.02] select-none tracking-tighter">
          TECHS
        </h1>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight">
            Some of the techs I like to <br className="hidden md:block" />
            <span className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]"> work with</span>
          </h2>
        </div>

        {/* Terminal Window UI */}
        <motion.div 
          className="w-full bg-slate-950/60 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-6 py-4 bg-slate-900/50 border-b border-white/10">
            <span className="text-slate-400 font-mono text-sm tracking-widest">~/workspace/techs</span>
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-black/20"></div>
              <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-black/20"></div>
              <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-black/20"></div>
            </div>
          </div>

          {/* Interactive Tabs */}
          <div className="flex overflow-x-auto custom-scrollbar border-b border-white/10">
            {categories.map(cat => (
              <button 
                key={cat.id} 
                onClick={() => setActiveTab(cat.id)}
                className={`relative px-6 py-4 font-semibold text-sm whitespace-nowrap transition-colors ${activeTab === cat.id ? 'text-cyan-400' : 'text-slate-400 hover:text-white'}`}
              >
                {cat.title}
                {activeTab === cat.id && (
                  <motion.div 
                    layoutId="techTabIndicator" 
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" 
                  />
                )}
              </button>
            ))}
          </div>

          <div className="p-6 md:p-10 min-h-[400px]">
            {/* Description */}
            <p className="text-slate-400 italic text-sm md:text-base leading-relaxed mb-8 max-w-3xl">
              {activeCategory.description}
            </p>
            
            {/* Tab Content Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.3, staggerChildren: 0.03 } },
                  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } }
                }}
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
              >
                {activeCategory.tools.map(tool => (
                  <motion.div
                    key={tool}
                    variants={{
                      hidden: { opacity: 0, scale: 0.95 },
                      visible: { opacity: 1, scale: 1 }
                    }}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center p-3 md:p-4 rounded-xl bg-white/[0.02] hover:bg-white/5 transition-all duration-300 border border-white/5 hover:border-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] cursor-default group"
                  >
                    <img loading="lazy" 
                      src={`https://cdn.simpleicons.org/${getSlug(tool)}/white`} 
                      alt={`${tool} icon`}
                      className="w-5 h-5 mr-3 object-contain opacity-70 group-hover:opacity-100 group-hover:brightness-125 transition-all"
                      onError={(e) => {
                        // Fallback: hide the image icon if simpleicons 404s for extremely obscure tools
                        e.target.style.display = 'none';
                      }}
                    />
                    <span className="text-sm font-medium text-slate-400 group-hover:text-white transition-colors">
                      {tool}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
