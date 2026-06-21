import { motion } from 'framer-motion';

export default function ScrollReveal({ children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, filter: "blur(15px)", y: 40 }}
      whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)", y: 0 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-15%" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
