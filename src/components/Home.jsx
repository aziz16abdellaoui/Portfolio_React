import React, { useState, useEffect, memo } from 'react';
import { motion } from 'framer-motion';
import { FiArrowDown, FiGithub, FiLinkedin, FiMail, FiDownload, FiShield, FiActivity } from 'react-icons/fi';
import { HiCode } from 'react-icons/hi';
import { summary } from '../constants';
import profileImage from '../assets/portrait-main.jpg';
import About from './About';
import Projects from './Projects';
import Experience from './Experience';
import Contact from './Contact';

const roles = ['Cybersecurity Analyst', 'Security Automation Engineer', 'SOC Analyst', 'Vulnerability Assessor'];

const Home = memo(() => {
  const [currentRole, setCurrentRole] = useState(0);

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
    <div className="bg-[#0b1014] min-h-screen overflow-x-hidden text-slate-100">
      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(20,184,166,0.17),transparent_38%),radial-gradient(circle_at_80%_20%,rgba(245,158,11,0.18),transparent_30%),radial-gradient(circle_at_50%_100%,rgba(56,189,248,0.15),transparent_32%)]"></div>
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.12) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        </div>

        <div className="relative z-10 px-4 max-w-6xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center"
          >
            <div className="text-center lg:text-left">
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-300/40 bg-teal-500/10 text-teal-200 text-sm mb-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <FiShield /> Security-first portfolio
              </motion.div>

              <motion.h1
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-5 leading-tight"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
              >
                Mohamed Aziz
                <span className="block mt-2 bg-gradient-to-r from-teal-300 via-cyan-300 to-amber-300 bg-clip-text text-transparent">
                  Cybersecurity Analyst
                </span>
              </motion.h1>

              <motion.div
                className="text-xl sm:text-2xl font-semibold text-slate-200 mb-5 h-9"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <motion.span
                  key={currentRole}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="inline-flex items-center gap-2"
                >
                  <FiActivity className="text-amber-300" /> {roles[currentRole]}
                </motion.span>
              </motion.div>

              <motion.p
                className="text-base sm:text-lg text-slate-300 mb-8 max-w-2xl leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                I design practical security workflows that move from detection to action. 10+ scanner modules,
                25+ assessed subdomains, and SOC-style monitoring dashboards built during hands-on internships.
              </motion.p>

              <motion.div
                className="grid sm:grid-cols-3 gap-3 mb-9"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.95 }}
              >
                <div className="rounded-xl border border-slate-700/80 bg-slate-900/55 p-4 text-center sm:text-left">
                  <div className="text-2xl font-bold text-teal-300">10+</div>
                  <div className="text-sm text-slate-400">Security modules</div>
                </div>
                <div className="rounded-xl border border-slate-700/80 bg-slate-900/55 p-4 text-center sm:text-left">
                  <div className="text-2xl font-bold text-cyan-300">25+</div>
                  <div className="text-sm text-slate-400">Subdomains assessed</div>
                </div>
                <div className="rounded-xl border border-slate-700/80 bg-slate-900/55 p-4 text-center sm:text-left">
                  <div className="text-2xl font-bold text-amber-300">3</div>
                  <div className="text-sm text-slate-400">Security internships</div>
                </div>
              </motion.div>

              <motion.div
                className="flex flex-col sm:flex-row flex-wrap gap-4 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.05 }}
              >
                <motion.a
                  href="#about"
                  onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}
                  className="px-7 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 rounded-xl font-semibold hover:brightness-110 transition-all duration-300 flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                >
                  About Me
                </motion.a>

                <motion.a
                  href="#projects"
                  onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}
                  className="px-7 py-3 border border-slate-500 text-slate-200 rounded-xl font-semibold hover:bg-slate-700/40 transition-all duration-300 flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Projects
                </motion.a>

                <motion.a
                  href="/CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3 border border-amber-300/60 text-amber-200 rounded-xl font-semibold hover:bg-amber-400/10 transition-all duration-300 flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FiDownload /> Resume
                </motion.a>
              </motion.div>

              <motion.div
                className="flex justify-center lg:justify-start gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <motion.a
                  href={summary.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-slate-900/60 backdrop-blur-sm border border-slate-700 rounded-full text-slate-400 hover:text-white hover:border-teal-400 transition-all duration-300"
                  whileHover={{ scale: 1.08, rotate: 4 }}
                >
                  <FiGithub className="text-xl" />
                </motion.a>

                <motion.a
                  href={summary.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-slate-900/60 backdrop-blur-sm border border-slate-700 rounded-full text-slate-400 hover:text-white hover:border-cyan-400 transition-all duration-300"
                  whileHover={{ scale: 1.08, rotate: -4 }}
                >
                  <FiLinkedin className="text-xl" />
                </motion.a>

                <motion.a
                  href={`mailto:${summary.email}`}
                  className="p-3 bg-slate-900/60 backdrop-blur-sm border border-slate-700 rounded-full text-slate-400 hover:text-white hover:border-amber-400 transition-all duration-300"
                  whileHover={{ scale: 1.08, rotate: 4 }}
                >
                  <FiMail className="text-xl" />
                </motion.a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.35, duration: 0.7 }}
              className="relative"
            >
              <div className="relative max-w-md mx-auto">
                <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-r from-teal-500/30 via-cyan-500/20 to-amber-400/30 blur-xl"></div>
                <div className="relative bg-slate-900/75 border border-slate-700 rounded-[2rem] p-4 backdrop-blur-sm">
                  <div className="rounded-[1.5rem] overflow-hidden border border-slate-600/70">
                    <img
                      src={profileImage}
                      alt="Mohamed Aziz Abdellaoui - Cybersecurity Analyst"
                      className="w-full h-[440px] object-cover object-top"
                    />
                  </div>
                  <div className="absolute top-8 right-8 px-3 py-1 rounded-full bg-slate-950/70 border border-teal-300/40 text-xs text-teal-200">
                    Open to work
                  </div>
                  <div className="absolute -bottom-3 -left-3 bg-slate-950 border border-amber-300/50 text-amber-200 text-xs rounded-lg px-3 py-2 flex items-center gap-2">
                    <HiCode /> Secure by design
                  </div>
                </div>
              </div>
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
              className="p-3 bg-slate-800/70 backdrop-blur-sm border border-slate-500/50 rounded-full text-slate-100 hover:bg-slate-700/70 transition-all duration-300"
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
