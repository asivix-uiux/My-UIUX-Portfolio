import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects'
import { cn } from '../utils/cn'

export default function Projects() {
  return (
    <section id="projects" className="py-24 container mx-auto px-6 max-w-5xl">
      <div className="mb-12">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Selected Work</h2>
        <p className="text-foreground/60 text-lg max-w-2xl">A collection of my recent projects and experiments, showcasing minimalist aesthetics and smooth interactions.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[300px] gap-6">
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={cn(
              "glass-panel group relative overflow-hidden flex flex-col justify-end p-6 cursor-pointer",
              project.span
            )}
          >
            <div className={cn("absolute inset-0 bg-gradient-to-br opacity-50 z-0", project.color)} />
            <div 
              className="absolute inset-0 bg-cover bg-center z-0 opacity-20 group-hover:opacity-40 transition-opacity duration-700 group-hover:scale-105 transition-transform"
              style={{ backgroundImage: `url(${project.image})` }}
            />
            
            <div className="relative z-10 transition-transform duration-300 group-hover:-translate-y-2">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 text-white">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
              <p className="text-white/80 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-black/30 backdrop-blur-md border border-white/10 text-white">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
