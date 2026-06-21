import React from 'react';
import { GraduationCap, Code2, Sparkles, Server, Briefcase, Download } from 'lucide-react';
import BlurZoomReveal from '../components/BlurZoomReveal';

export default function Resume() {
  return (
    <div className="min-h-screen bg-transparent text-slate-300 py-12 md:py-24 px-4 md:px-12 relative z-10 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-white">
            Curriculum <span className="text-cyan-400 italic">Vitae.</span>
          </h1>
          <a 
            href="/Asitha_Jayarathne_CV.pdf" 
            target="_blank"
            rel="noopener noreferrer"
            download="Asitha_Jayarathne_CV.pdf"
            className="clickable group flex items-center gap-2 px-6 py-3 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 font-bold rounded-full transition-all hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]"
          >
            <Download size={18} className="group-hover:-translate-y-1 transition-transform" />
            Download CV
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Left Column (Sticky Sidebar) */}
          <div className="lg:col-span-4 space-y-12 lg:sticky lg:top-24 h-fit">
            <BlurZoomReveal>
              {/* Summary */}
              <div className="space-y-4 mb-12">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest border-l-2 border-cyan-400 pl-3">Summary</h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  With over 6 years of experience driving digital innovation, I am a Senior Product Designer and Developer who bridges exceptional UI/UX with robust full-stack engineering. I specialize in conceptualizing end-to-end products and seamlessly integrating AI to elevate user experiences. By combining advanced programming skills with a strong analytical background in physics, I solve complex technical challenges and optimize digital workflows to deliver impactful, user-centric solutions.
                </p>
              </div>

              {/* Technical Skills */}
              <div className="space-y-6 mb-12">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest border-l-2 border-cyan-400 pl-3">Technical Skills & Competencies</h3>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-semibold text-white mb-2 flex items-center gap-2"><Code2 size={14} className="text-cyan-400"/> Frontend & UI Engineering</h4>
                    <div className="flex flex-wrap gap-2">
                      {['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'WebGL / React Three Fiber'].map(s => (
                        <span key={s} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs">{s}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-xs font-semibold text-white mb-2 flex items-center gap-2"><Server size={14} className="text-purple-400"/> Backend & Architecture</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Node.js', 'Python', 'RESTful APIs', 'Headless CMS'].map(s => (
                        <span key={s} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs">{s}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-white mb-2 flex items-center gap-2"><Sparkles size={14} className="text-emerald-400"/> Design & AI Integration</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Figma', 'Advanced Prototyping', 'Usability Testing', 'AI Integration', 'Prompt Engineering', 'Workflow Automation'].map(s => (
                        <span key={s} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs">{s}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-white mb-2 flex items-center gap-2"><GraduationCap size={14} className="text-pink-400"/> Capabilities & Languages</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Product Strategy', 'System Architecture', 'Ecommerce', 'Client Collaboration', 'Professional English', 'Native Sinhala'].map(s => (
                        <span key={s} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Education */}
              <div className="space-y-6">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest border-l-2 border-cyan-400 pl-3">Education</h3>
                
                <div className="space-y-6">
                  <div className="relative pl-4 border-l border-white/10">
                    <div className="absolute w-2 h-2 rounded-full bg-cyan-400 -left-[4.5px] top-1.5 shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>
                    <h4 className="text-white font-bold text-sm">BSc in Physics and Electronics (Computer Studies)</h4>
                    <p className="text-xs text-slate-400 mt-1">University of Kelaniya</p>
                    <p className="text-xs text-cyan-400/80 mt-1 font-mono">April 2024 - Present</p>
                  </div>
                  
                  <div className="relative pl-4 border-l border-white/10">
                    <div className="absolute w-2 h-2 rounded-full bg-purple-400 -left-[4.5px] top-1.5"></div>
                    <h4 className="text-white font-bold text-sm">Physical Science Stream in Advanced Level</h4>
                    <p className="text-xs text-slate-400 mt-1">St. Anthony's College, Kandy</p>
                    <p className="text-xs text-purple-400/80 mt-1 font-mono">May 2020 - Feb 2023</p>
                  </div>
                </div>
              </div>
            </BlurZoomReveal>
          </div>

          {/* Right Column (Main Content) */}
          <div className="lg:col-span-8 space-y-16">
            
            {/* Work Experience */}
            <div>
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-8 border-b border-white/10 pb-4 flex items-center gap-4">
                <Briefcase size={16} /> Work Experience
              </h3>
              
              <div className="space-y-12">
                
                {/* Fiverr */}
                <BlurZoomReveal>
                  <div className="clickable p-8 rounded-3xl bg-slate-900/50 border border-white/10 relative hover:border-cyan-500/30 transition-colors shadow-2xl">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                      <div>
                        <h4 className="text-xl font-bold text-white">Senior Product Designer and Developer</h4>
                        <p className="text-sm text-cyan-400 font-medium mt-1">Fiverr, USA</p>
                      </div>
                      <span className="text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1 rounded-full border border-white/5">May 2020 - Present</span>
                    </div>
                    <ul className="space-y-3">
                      <li className="flex items-start text-sm text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 mr-3 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                        Designed full-stack products for global clients with a 5.0 rating.
                      </li>
                      <li className="flex items-start text-sm text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 mr-3 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                        Integrated AI to automate workflows, boosting user engagement by 40%.
                      </li>
                      <li className="flex items-start text-sm text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 mr-3 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                        Built scalable, responsive web architectures from complex business requirements.
                      </li>
                    </ul>
                  </div>
                </BlurZoomReveal>

                {/* Sophia Digital */}
                <BlurZoomReveal delay={0.1}>
                  <div className="clickable p-8 rounded-3xl bg-slate-900/50 border border-white/10 relative hover:border-cyan-500/30 transition-colors shadow-2xl">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                      <div>
                        <h4 className="text-xl font-bold text-white">Senior Product Designer and Developer</h4>
                        <p className="text-sm text-cyan-400 font-medium mt-1">Sophia Digital Technology, Hong Kong</p>
                      </div>
                      <span className="text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1 rounded-full border border-white/5">May 2024 - May 2026</span>
                    </div>
                    <ul className="space-y-3">
                      <li className="flex items-start text-sm text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 mr-3 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                        Led UI/UX design and technical execution to meet business goals.
                      </li>
                      <li className="flex items-start text-sm text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 mr-3 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                        Architected AI-driven journeys, boosting mobile app usability and retention.
                      </li>
                      <li className="flex items-start text-sm text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 mr-3 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                        Drove cross-functional collaboration to accelerate critical software releases.
                      </li>
                    </ul>
                  </div>
                </BlurZoomReveal>

                {/* NORDBLICK */}
                <BlurZoomReveal delay={0.2}>
                  <div className="clickable p-8 rounded-3xl bg-slate-900/50 border border-white/10 relative hover:border-cyan-500/30 transition-colors shadow-2xl">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                      <div>
                        <h4 className="text-xl font-bold text-white">Senior Product Designer and Developer</h4>
                        <p className="text-sm text-cyan-400 font-medium mt-1">NORDBLICK AGENTUR, Germany</p>
                      </div>
                      <span className="text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1 rounded-full border border-white/5">Feb 2023 - Feb 2024</span>
                    </div>
                    <ul className="space-y-3">
                      <li className="flex items-start text-sm text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 mr-3 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                        Directed UI/UX design systems and full-stack development for European clients.
                      </li>
                      <li className="flex items-start text-sm text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 mr-3 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                        Streamlined product lifecycles, achieving 3x faster development handoffs.
                      </li>
                      <li className="flex items-start text-sm text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 mr-3 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                        Conducted rigorous usability testing to maximize user task completion.
                      </li>
                    </ul>
                  </div>
                </BlurZoomReveal>

                {/* Labor Bunch */}
                <BlurZoomReveal delay={0.3}>
                  <div className="clickable p-8 rounded-3xl bg-slate-900/50 border border-white/10 relative hover:border-cyan-500/30 transition-colors shadow-2xl">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                      <div>
                        <h4 className="text-xl font-bold text-white">Product Designer and Developer</h4>
                        <p className="text-sm text-cyan-400 font-medium mt-1">The Labor Bunch Corporation, USA</p>
                      </div>
                      <span className="text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1 rounded-full border border-white/5">July 2021 - Dec 2022</span>
                    </div>
                    <ul className="space-y-3">
                      <li className="flex items-start text-sm text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 mr-3 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                        Bridged design and engineering, building scalable logic for high-traffic apps.
                      </li>
                      <li className="flex items-start text-sm text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 mr-3 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                        Merged UX principles with robust code, significantly reducing time-to-market.
                      </li>
                      <li className="flex items-start text-sm text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 mr-3 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                        Analyzed user metrics to refine architecture, executing 100% of requirements.
                      </li>
                    </ul>
                  </div>
                </BlurZoomReveal>

              </div>
            </div>

            {/* Key Projects */}
            <div>
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-8 border-b border-white/10 pb-4 flex items-center gap-4">
                <Code2 size={16} /> Key Projects
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Project 1 */}
                <BlurZoomReveal>
                  <div className="clickable p-6 rounded-2xl bg-white/5 border border-white/10 h-full flex flex-col hover:bg-white/10 transition-colors shadow-xl">
                    <h5 className="text-white font-bold mb-1">Hip-Hop Musical Cartoon Website</h5>
                    <p className="text-xs text-cyan-400 font-mono mb-4">USA</p>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Designed a vibrant, media-rich platform for Gen Z using custom personas, interactive UI/UX, and robust modern JavaScript engineering.
                    </p>
                  </div>
                </BlurZoomReveal>

                {/* Project 2 */}
                <BlurZoomReveal delay={0.1}>
                  <div className="clickable p-6 rounded-2xl bg-white/5 border border-white/10 h-full flex flex-col hover:bg-white/10 transition-colors shadow-xl">
                    <h5 className="text-white font-bold mb-1">Artist Portfolio Website: Natascha Rooney</h5>
                    <p className="text-xs text-cyan-400 font-mono mb-4">Germany</p>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Engineered a minimalist, high-performance web gallery for art collectors, leveraging curator personas to design an elegant, intuitive UI/UX.
                    </p>
                  </div>
                </BlurZoomReveal>

                {/* Project 3 */}
                <BlurZoomReveal delay={0.2}>
                  <div className="clickable p-6 rounded-2xl bg-white/5 border border-white/10 h-full flex flex-col hover:bg-white/10 transition-colors shadow-xl">
                    <h5 className="text-white font-bold mb-1">Music Purchase App</h5>
                    <p className="text-xs text-cyan-400 font-mono mb-4">Ghana</p>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Developed a mobile-first, cross-platform e-commerce application, utilizing localized user research to create seamless, culturally resonant checkout experiences.
                    </p>
                  </div>
                </BlurZoomReveal>

              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
