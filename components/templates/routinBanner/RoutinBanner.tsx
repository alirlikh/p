'use client';

import { motion, Variants } from 'framer-motion';
import { useEntranceReveal } from '@/components/materials/entrance/useEntranceReveal';

const RoutinBanner = () => {
  const revealed = useEntranceReveal();
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.div
      className="flex flex-col justify-center items-center *:p-3 *:my-7 md:*:my-4 *:font-extrabold *:text-[60px] *:leading-[100px]"
      variants={containerVariants}
      initial="hidden"
      whileInView={revealed ? 'visible' : undefined}
      viewport={{ once: true, margin: '-100px' }}
    >
      <motion.h2 className="text-violet-300" variants={itemVariants}>Coding</motion.h2>
      <motion.h2 className="text-violet-500" variants={itemVariants}>Javascript</motion.h2>
      <motion.h2 className="text-violet-700" variants={itemVariants}>React</motion.h2>
      <motion.h2 className="text-violet-900" variants={itemVariants}>Coffee</motion.h2>
    </motion.div>
  );
};

export default RoutinBanner;
