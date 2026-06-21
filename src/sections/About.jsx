import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

const skills = [
  "UI/UX Design", "React & Next.js", "Tailwind CSS", "Framer Motion", 
  "Prototyping", "Design Systems", "Web Performance", "Accessibility"
]

export default function About() {
  return (
    <section id="about" className="py-24 container mx-auto px-6 max-w-5xl relative">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">About Me</h2>
          <p className="text-foreground/70 text-lg mb-6 leading-relaxed">
            I'm a digital product designer and developer with over 5 years of experience building 
            beautiful, functional, and user-centric web applications. 
          </p>
          <p className="text-foreground/70 text-lg mb-8 leading-relaxed">
            My philosophy is simple: technology should be invisible, and design should be 
            intuitive. I bridge the gap between aesthetics and engineering.
          </p>
          
          <div className="grid grid-cols-2 gap-4">
            {skills.map((skill, index) => (
              <motion.div 
                key={skill}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5 text-gradient-mid" />
                <span className="text-foreground/80 font-medium">{skill}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-gradient-start/20 to-gradient-end/20 rounded-3xl blur-2xl z-0" />
          <div className="glass-panel p-2 relative z-10 aspect-square rounded-3xl overflow-hidden">
            <img loading="lazy" 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop" 
              alt="Portrait" 
              className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
