"use client";

import { motion, Variants } from "framer-motion";
import React from "react";
import { BiLogoTypescript } from "react-icons/bi";
import { FaFigma, FaGitAlt, FaNodeJs, FaReact } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiEslint } from "react-icons/si";
import { TbBrandNextjs } from "react-icons/tb";
import { VscGithub, VscVscode } from "react-icons/vsc";

// Defines the animation variants for the icons.
// The `duration` parameter allows each icon to have a unique animation speed.
const iconVariants = (duration: number): Variants => ({
  initial: { y: -10 },
  animate: {
    y: [10, -10],
    transition: {
      duration: duration,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

// A wrapper component for each icon to apply the animation and styling.
// The styling now includes a border and a blurred background.
const AnimatedIcon = ({ children, duration }: { children: React.ReactNode, duration: number }) => (
    <motion.div
      variants={iconVariants(duration)}
      initial="initial"
      animate="animate"
      className="rounded-2xl border border-white/15 px-4 m-1 py-4 bg-white/5 backdrop-blur-xl flex items-center justify-center hover:scale-110 transition-transform duration-300"
    >
      {children}
    </motion.div>
);

const Tecnologia: React.FC = () => {
  return (
    <div id="skills-tools" className="pb-24">
      <motion.h2 
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 1.5 }}
        className="my-20 text-center text-4xl"
      >
        Skills & Tools
      </motion.h2>
      <motion.div
        whileInView={{ opacity: 1, x: 0 }}
        initial={{ opacity: 0, x: -100 }}
        transition={{ duration: 1 }}
        className="flex flex-wrap items-center justify-center gap-4"
      >
        <AnimatedIcon duration={2.5}>
          <FaReact className="text-7xl text-cyan-400" />
        </AnimatedIcon>
        <AnimatedIcon duration={3}>
          <TbBrandNextjs className="text-7xl" />
        </AnimatedIcon>
        <AnimatedIcon duration={5}>
          <RiTailwindCssFill className="text-7xl text-cyan-400" />
        </AnimatedIcon>
        <AnimatedIcon duration={2}>
          <BiLogoTypescript className="text-7xl text-blue-600" />
        </AnimatedIcon>
        <AnimatedIcon duration={6}>
          <FaFigma className="text-7xl" />
        </AnimatedIcon>
        <AnimatedIcon duration={4}>
          <VscGithub className="text-7xl" />
        </AnimatedIcon>
        <AnimatedIcon duration={5}>
          <FaGitAlt className="text-7xl text-[#f04c2b]" />
        </AnimatedIcon>
        <AnimatedIcon duration={2}>
          <SiEslint className="text-7xl" />
        </AnimatedIcon>
        <AnimatedIcon duration={4.5}>
          <FaNodeJs className="text-7xl text-lime-600" />
        </AnimatedIcon>
        <AnimatedIcon duration={3.5}>
          <VscVscode className="text-7xl text-blue-600" />
        </AnimatedIcon>
      </motion.div>
    </div>
  );
};

export default Tecnologia;
