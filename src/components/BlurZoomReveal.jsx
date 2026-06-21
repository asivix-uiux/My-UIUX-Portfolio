import React from 'react';
import { motion } from 'framer-motion';

export default function BlurZoomReveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.65, filter: "blur(20px)" }}
      whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay }}
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -100px 0px" }}
      style={{ willChange: "transform, filter, opacity" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
