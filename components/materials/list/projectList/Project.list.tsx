"use client"

import { motion } from "framer-motion";
import ProjectCard from "../../card/projectCard/Project.card";
import { IProject } from "@/data";
import { FC } from "react";
import { useEntranceReveal } from "@/components/materials/entrance/useEntranceReveal";

export interface ProjectListProps {
  projects:IProject[]
}

const ProjectList:FC<ProjectListProps> =  ({projects}) => {
  const revealed = useEntranceReveal();

  const animationVariants = {
    initial: {
      y: -100,
      opacity: 0,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        staggerChildren: 0.5,
        delayChildren: 0.3,
      },
    },
  };
  return (
    <motion.div
      variants={animationVariants}
      initial={"initial"}
      animate={revealed ? "animate" : undefined}
      className="py-16 mx-auto flex flex-row items-center justify-center flex-wrap"
    >
      {projects?.map((project: IProject, index: number) => {
        return <ProjectCard key={index} project={project} />;
      })}
    </motion.div>
  );
};
export default ProjectList;
