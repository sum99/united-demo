import React, { ReactNode } from 'react';
import { motion, Variants } from 'framer-motion';

const headline: Variants = {
  offscreen: {
    opacity: 0,
    y: 100,
    transition: {
      duration: 0.2,
    },
  },
  onscreen: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 30,
      mass: 1,
      delay: 0,
    },
  },
};
export default function GAnimatedHeader({ children }: { children: ReactNode }) {
  return <motion.div
        initial="offscreen"
        whileInView="onscreen"
        variants={headline}
        viewport={{ once: true }}
    >
        {children}
    </motion.div>;
}
