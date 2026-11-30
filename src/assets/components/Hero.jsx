import React from 'react';
import { motion } from 'framer-motion';
import profileImage from '../Images/profile.jpg';

function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-slate-100 relative overflow-hidden pt-20">
      {/* Background blob */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[radial-gradient(circle,rgba(59,130,246,0.2)_0%,rgba(15,23,42,0)_70%)] rounded-full blur-[100px] animate-blobFloat pointer-events-none" />
      <div className="relative z-10 flex flex-col items-center md:flex-row gap-12 max-w-5xl px-4">
        <motion.div
          className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Hi, I’m <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-violet-500">Bahati</span>
          </h1>
          <p className="text-lg text-slate-400 mb-6 max-w-md mx-auto md:mx-0">
            Frontend developer crafting responsive, performant web experiences with React, Tailwind CSS, and modern animation.
          </p>
          <a
            href="#projects"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-500 transition-colors"
          >
            View My Projects
          </a>
        </motion.div>
        <motion.div
          className="flex-1 w-48 h-48 md:w-64 md:h-64"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
        >
          <img
            src={profileImage}
            alt="Profile"
            className="w-full h-full object-cover rounded-full border-4 border-slate-700"
          />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
