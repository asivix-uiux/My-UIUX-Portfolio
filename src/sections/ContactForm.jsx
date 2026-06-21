import { motion } from 'framer-motion';
import MagneticButton from '../components/MagneticButton';

export default function ContactForm() {
  return (
    <section id="contact" className="py-32 px-4 md:px-8 max-w-4xl mx-auto relative z-10">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass-card glass-glow p-8 md:p-16 relative overflow-hidden"
      >
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500/20 blur-3xl rounded-full" />
        
        <div className="relative z-10 mb-12">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4">Let's Connect</h2>
          <p className="text-slate-400">Have a project in mind? Drop me a message.</p>
        </div>
        
        <form className="relative z-10 flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-slate-300">Name</label>
              <input 
                type="text" 
                id="name" 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all"
                placeholder="John Doe"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-slate-300">Email</label>
              <input 
                type="email" 
                id="email" 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all"
                placeholder="john@example.com"
              />
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-sm font-medium text-slate-300">Message</label>
            <textarea 
              id="message" 
              rows={4}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all resize-none"
              placeholder="Tell me about your project..."
            />
          </div>
          
          <div className="mt-4 flex justify-end">
            <MagneticButton className="inline-flex items-center justify-center px-8 py-4 bg-white text-slate-900 rounded-xl font-bold uppercase tracking-wider hover:bg-indigo-50 transition-colors cursor-pointer">
              Send Message
            </MagneticButton>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
