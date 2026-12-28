'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { useEntranceReveal } from '@/components/materials/entrance/useEntranceReveal';

export const AnimatedHeading = ({ children }: { children: ReactNode }) => {
  const revealed = useEntranceReveal();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={revealed ? { opacity: 1, scale: 1 } : undefined}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      viewport={{ once: true }}
      className="md:my-16 my-9 sm:my-10 flex justify-center items-center sm:text-[30px] md:text-[50px] text-[20px] text-center"
    >
      <h2 className="sm:max-w-87.5 md:max-w-125 max-w-75 md:leading-20">
        {children}
      </h2>
    </motion.div>
  );
};

export const FadeInWrapper = ({ children }: { children: ReactNode }) => {
  const revealed = useEntranceReveal();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={revealed ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 1, delay: 0.2 }}
      viewport={{ once: true }}
    >
      {children}
    </motion.div>
  );
};
