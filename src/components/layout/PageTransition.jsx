import { useLayoutEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const EASE_OUT = [0.23, 1, 0.32, 1];

/** Fade and slight rise between inner pages; opacity only under reduced motion. */
export default function PageTransition({ children, onMount }) {
  const reduce = useReducedMotion();
  // Runs once the new page is in the DOM, so scroll targets exist and the page is tall enough.
  useLayoutEffect(() => {
    onMount?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
