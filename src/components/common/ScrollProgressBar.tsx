import { motion, useScroll } from 'framer-motion';

// Driven by a motion value and a transform, so scrolling causes no React renders or layout work.
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden
      className="fixed left-0 top-0 z-50 h-[3px] w-full origin-left bg-grad-primary"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
