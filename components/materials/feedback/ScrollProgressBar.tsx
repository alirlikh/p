'use client';

import { motion, useScroll } from 'framer-motion';

const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-purple-600 origin-left z-[10000]"
      style={{ scaleX: scrollYProgress }}
    />
  );
};

export default ScrollProgressBar;
