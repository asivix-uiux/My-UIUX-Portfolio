import { motion } from 'framer-motion'
import { Send, Mail } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="py-24 container mx-auto px-6 max-w-3xl text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-panel p-12 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gradient-start/10 pointer-events-none" />
        
        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6 border border-white/10">
          <Mail className="w-8 h-8 text-foreground" />
        </div>
        
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Let's work together</h2>
        <p className="text-foreground/70 text-lg mb-8 max-w-xl mx-auto">
          Whether you have a project in mind, a question, or just want to say hi, 
          my inbox is always open.
        </p>
        
        <a 
          href="mailto:hello@example.com"
          className="inline-flex items-center gap-2 bg-foreground text-background px-8 py-4 rounded-full font-semibold hover:bg-foreground/90 transition-colors"
        >
          Say Hello <Send className="w-4 h-4" />
        </a>
      </motion.div>
      
      <footer className="mt-24 text-center text-foreground/40 text-sm">
        <p>© {new Date().getFullYear()} John Doe. All rights reserved.</p>
        <p className="mt-2">Designed & Built with React & Framer Motion</p>
      </footer>
    </section>
  )
}
