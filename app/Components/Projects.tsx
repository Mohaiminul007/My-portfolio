"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import { motion, Variants } from "framer-motion";
import { FaExternalLinkAlt } from "react-icons/fa"; // Added an icon for a link

// Import your project image here instead of in the constants file
import project1 from "../assets/projects/project-1.png";

// I've defined a mock PROJECTS array here for a complete, runnable example.
// Please use your original PROJECTS data and just move the image import.
export interface Project {
  title: string;
  image: StaticImageData; // Use the StaticImageData type
  description: string;
  technologies: string[];
  link: string; // Added a link for each project
}

const PROJECTS: Project[] = [
  {
    title: "AI SEO",
    image: project1,
    description:
      "Developed a modern, responsive website for a fictional AI startup to demonstrate proficiency in front-end development. The site features advanced animations, interactive elements, and a dynamic user interface. Built with React and Next.js, styled with Tailwind CSS, and utilizing TypeScript for type safety, this project highlights skills in creating engaging, high-performance web experiences.",
    technologies: ["HTML", "TailwindCSS", "React", "Node.js", "Nextjs", "TypeScript"],
    link: "https://ai-seo-gamma-umber.vercel.app",
  },
  // Add other projects here
];

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      staggerChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0 },
};

const Projects: React.FC = () => {
  return (
    <div id="projects" className="pb-4">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 0.5 }}
        className="my-20 text-center text-4xl"
      >
        Projects
      </motion.h2>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
      >
        {PROJECTS.map((project, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="mb-8 flex flex-wrap lg:justify-center rounded-xl p-4 md:p-8 border border-white/10 backdrop-blur-md"
          >
            <div className="w-full lg:w-1/4 flex justify-center lg:justify-start">
              <Image
                src={project.image}
                alt={project.title}
                width={250}
                height={250}
                className="mb-6 rounded-lg object-cover"
              />
            </div>
            <div className="w-full max-w-xl lg:w-3/4 lg:pl-10">
              <div className="flex items-center gap-4 mb-2">
                <h3 className="font-semibold text-2xl">{project.title}</h3>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-600 transition-colors">
                  <FaExternalLinkAlt className="text-lg" />
                </a>
              </div>
              <p className="mb-4 text-stone-400">{project.description}</p>
              {project.technologies.map((tech, techIndex) => (
                <span
                  className="mr-2 rounded bg-stone-900 p-2 text-sm font-medium text-stone-300"
                  key={techIndex}
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Projects;
