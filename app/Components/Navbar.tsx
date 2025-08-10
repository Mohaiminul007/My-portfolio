"use client";
import React, { useState } from "react";
import { FaBars, FaFacebook, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import Image from "next/image";
import { VscGithub } from "react-icons/vsc";



const NAV_LINKS = [
    { label: "About Me", href: "#about" },
    { label: "Skills & Tools", href: "#skills-tools" },
    { label: "Projects", href: "#projects" },
    
]

const Navbar: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
      <div>
        <header className="py-4 mb-5 lg:mb-0 border-b md:border-none border-white/20 sticky top-0 z-20">
            <div className="absolute inset-0 backdrop-blur -z-10 md:hidden"></div>
            <div className="container sticky top-0 z-10">
                <div className="flex justify-between items-center md:border md:border-white/15 md:p-2.5 md:rounded-xl max-w-2xl mx-auto md:backdrop-blur">
                    {/* Logo Section */}
                    <div>
                        <a href="#about" className="border w-10 h-10 rounded-lg border-white/20 inline-flex items-center justify-center bg-black">
                            <span className="font-semibold text-2xl">M</span>
                        </a>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex gap-8 text-sm">
                        {NAV_LINKS.map((link) => (
                            <a key={link.label} className="nav-foot-links" href={link.href}>
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    {/* Mobile: Contact Me Button + Menu Button */}
                    <div className="md:hidden flex items-center gap-3">
                      <div>
                        <VscGithub className="text-xl" />
                      </div>
                        <button  className="relative cursor-pointer  mr-5 py-2 px-3 rounded-lg font-medium text-sm bg-gradient-to-b from-slate-900 to-blue-600 shadow-[0px_0px_12px_0px_#3b82f6]">
                            <a href="#contact">Contact Me</a>
                        </button>
                        <button onClick={toggleMenu} className="text-white text-3xl">
                            {isMenuOpen ? <FaTimes /> : <FaBars />}
                        </button>
                    </div>

                    {/* Desktop: Contact Me Button */}
                    <div className="hidden md:flex gap-4 items-center">
                      <a href="https://github.com/Mohaiminul007" >
                        <VscGithub className="text-3xl" />
                      </a>
                      <a href="https://www.facebook.com/profile.php?id=61579366404085">
                        <FaFacebook className=" text-blue-500 text-3xl" />

                      </a>
                        <button className="relative cursor-pointer py-2 px-3 rounded-lg font-medium text-sm bg-gradient-to-b from-slate-900 to-blue-600 shadow-[0px_0px_12px_0px_#3b82f6]">
                            <a href="#contact">Contact Me</a>
                        </button>
                    </div>
                </div>
            </div>

        </header>
            {/* Mobile Navigation - Slide Down Animation */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div 
                        className="md:hidden bg-transparent  backdrop-blur-3xl rounded-b-4xl border border-gray-400/40 overflow-hidden"
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                        <nav className="flex flex-col items-center gap-4 text-lg py-4">
                            {NAV_LINKS.map((link) => (
                                <a key={link.label} className="nav-foot-links" href={link.href} onClick={toggleMenu}>
                                    {link.label}
                                </a>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Navbar;