import React, { useState, useEffect, memo } from 'react';
import { motion } from 'framer-motion';
import { FiArrowDown, FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';
import { HiCode } from 'react-icons/hi';
import { summary } from '../constants';
import profileImage from '../assets/1751722052130.png';
import About from './About';
import Projects from './Projects';
import Experience from './Experience';
import Contact from './Contact';

const Home = memo(() => {
  const [currentRole, setCurrentRole] = useState(0);
  const roles = ['Full Stack Developer', 'Cybersecurity Specialist', 'Backend Engineer', 'Problem Solver'];

  useEffect(() => {
    const roleInterval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);

    return () => clearInterval(roleInterval);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 via-black to-gray-800 min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 md:w-96 md:h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-3/4 left-1/2 w-48 h-48 md:w-64 md:h-64 bg-cyan-600/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="relative mb-8 group"
            >
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 mx-auto">
                {/* Animated Border Ring */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-purple-600 to-cyan-500 animate-spin-slow p-1">
                  <div className="w-full h-full bg-gray-900 rounded-full"></div>
                </div>
                
                {/* Profile Image */}
                <div className="absolute inset-2 rounded-full overflow-hidden shadow-2xl">
                  <img 
                    src={profileImage}
                    alt="Mohamed Aziz Abdellaoui - Cybersecurity Professional & Full Stack Developer"
                    className="w-full h-full object-cover object-center filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                  />
                </div>
                
                {/* Professional Badge */}
                <motion.div 
                  className="absolute -bottom-1 -right-1 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center border-4 border-gray-900 shadow-lg"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  <HiCode className="text-white text-lg sm:text-xl" />
                </motion.div>
                
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-600/20 blur-xl group-hover:blur-2xl transition-all duration-700"></div>
              </div>
            </motion.div>
            
            <motion.h1 
              className="text-3xl sm:text-5xl md:text-7xl font-bold text-white mb-4 sm:mb-6 px-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Hi, I'm <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">Mohamed Aziz</span>
            </motion.h1>
            
            <motion.div
              className="text-xl sm:text-2xl md:text-4xl font-semibold text-gray-300 mb-6 sm:mb-8 h-12 sm:h-16 px-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <motion.span
                key={currentRole}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
              >
                {roles[currentRole]}
              </motion.span>
            </motion.div>

            <motion.p 
              className="text-base sm:text-lg md:text-xl text-gray-400 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Passionate about building secure, scalable applications and exploring the depths of cybersecurity. 
              I create digital experiences that matter and protect what's important.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 sm:gap-6 mb-8 sm:mb-12 px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <motion.a
                href="#about"
                onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                About Me
              </motion.a>
              
              <motion.a
                href="#projects"
                onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}
                className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-blue-500 text-blue-400 rounded-full font-semibold hover:bg-blue-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
              </motion.a>

              <motion.a
                href="https://drive.google.com/drive/folders/1Zuf9KL8W81RaGTqZ0VD_rljxtZYh9VlZ?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-gray-500 text-gray-400 rounded-full font-semibold hover:bg-gray-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiDownload /> Resume
              </motion.a>
            </motion.div>

            <motion.div
              className="flex justify-center gap-4 sm:gap-6 px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <motion.a
                href={summary.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 sm:p-4 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-full text-gray-400 hover:text-white hover:border-blue-500 transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <FiGithub className="text-xl sm:text-2xl" />
              </motion.a>
              
              <motion.a
                href={summary.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 sm:p-4 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-full text-gray-400 hover:text-white hover:border-blue-500 transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: -5 }}
              >
                <FiLinkedin className="text-xl sm:text-2xl" />
              </motion.a>
              
              <motion.a
                href={`mailto:${summary.email}`}
                className="p-3 sm:p-4 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-full text-gray-400 hover:text-white hover:border-blue-500 transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <FiMail className="text-xl sm:text-2xl" />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden sm:block"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <button
              onClick={() => scrollToSection('about')}
              className="p-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white hover:bg-white/20 transition-all duration-300"
            >
              <FiArrowDown className="text-xl" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Sections */}
      <div id="about">
        <About />
      </div>
      
      <div id="projects">
        <Projects />
      </div>
      
      <div id="experience">
        <Experience />
      </div>
      
      <div id="contact">
        <Contact />
      </div>
    </div>
  );
});

export default Home;
