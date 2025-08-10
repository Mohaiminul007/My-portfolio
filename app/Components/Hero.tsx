"use client";
import { HERO_CONTENT } from "../constants";
import React from "react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0, x: -100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { // Changed from `Transition` to `transition` to follow Framer Motion casing
      duration: 1.5, // You can increase this value to make the animation slower
      staggerChildren: 0.5,
    },
  },
};

const ChildrenVariants = {
  hidden: { opacity: 0, x: -100 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }, // Changed from `Transition` to `transition`
};

const Hero = () => {
  return (
    <div id="about" className=" pb-4 lg:mb-36">
      <div className="flex flex-wrap lg:flex-row-reverse">
        <div className="w-full lg:w-1/2">
          <div className="flex justify-center lg:p-8">
            <motion.img
              src="/Durjoy.png"
              alt="durjoy"
              className=" border border-stone-900 rounded-3xl"
              initial={{ x: 100, opacity: 0 }}
              width={650}
              height={650}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
            />
          </div>
        </div>
        <div className="w-full lg:w-1/2">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="flex flex-col items-center lg:items-start mt-10"
          >
            <motion.h2
              variants={ChildrenVariants}
              className="pb-2 text-4xl tracking-tighter lg:text-8xl"
            >
              Mohaiminul Islam Durjoy
            </motion.h2>
            <motion.span
              variants={ChildrenVariants}
              className="bg-gradient-to-r from-stone-300 to-stone-600 bg-clip-text text-3xl tracking-tighter text-transparent"
            >
              Front End Devloper
            </motion.span>
            <motion.p
              variants={ChildrenVariants}
              className="my-2 max-w-lg py-6 text-xl leading-relaxed tracking-tighter"
            >
              {HERO_CONTENT}
            </motion.p>
            {/* download my resume button */}
            {/* <a href="/resume.pdf"
            target="_blank"
            rel="mohaiminul"
            download
            className="bg-white rounded-full p-4 text-sm text-stone-800 mb-10"
            >Download MY Resume</a> */}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;