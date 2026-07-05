import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiHome, FiUser, FiCode, FiBriefcase, FiMail } from 'react-icons/fi';
import { HiCode } from 'react-icons/hi';

const navItems = [
  { id: 'home', label: 'Home', icon: <FiHome className="text-lg" /> },
  { id: 'about', label: 'About', icon: <FiUser className="text-lg" /> },
  { id: 'projects', label: 'Projects', icon: <FiCode className="text-lg" /> },
  { id: 'experience', label: 'Experience', icon: <FiBriefcase className="text-lg" /> },
  { id: 'contact', label: 'Contact', icon: <FiMail className="text-lg" /> },
];

const Navbar = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Update active section based on scroll position
      const sections = navItems.map(item => item.id);
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (current && current !== activeSection) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const navbarVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.3 }
    }
  };

  const mobileMenuVariants = {
    hidden: { 
      opacity: 0,
      x: '100%',
      transition: { duration: 0.3 }
    },
    visible: { 
      opacity: 1,
      x: 0,
      transition: { 
        duration: 0.3,
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const mobileItemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.3 }
    }
  };

  return (
    <>
      <motion.nav
        variants={navbarVariants}
        initial="hidden"
        animate="visible"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-[#0c1117]/95 backdrop-blur-md border-b border-slate-700/60 py-2' 
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div 
              className="flex items-center gap-3"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-lg flex items-center justify-center text-slate-900">
                <HiCode className="text-white text-xl" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-white">Mohamed Aziz</h1>
                <p className="text-xs text-slate-400">Cybersecurity Analyst</p>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1 bg-slate-900/65 backdrop-blur-sm rounded-full p-2 border border-slate-700/50">
              {navItems.map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeSection === item.id
                      ? 'bg-gradient-to-r from-teal-400 to-cyan-500 text-slate-950 shadow-lg'
                      : 'text-slate-300 hover:text-white hover:bg-slate-700/40'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.icon}
                  <span className="hidden lg:inline">{item.label}</span>
                </motion.button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-3 bg-slate-900/60 backdrop-blur-sm rounded-full border border-slate-700/50 text-white hover:bg-slate-700/50 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isMobileMenuOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            
            {/* Mobile Menu */}
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="fixed top-0 right-0 bottom-0 z-50 w-80 bg-[#0c1117]/95 backdrop-blur-md border-l border-slate-700/50 md:hidden"
            >
              <div className="p-6 pt-20">
                <motion.div className="space-y-4">
                  {navItems.map((item) => (
                    <motion.button
                      key={item.id}
                      variants={mobileItemVariants}
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl text-left font-medium transition-all duration-300 ${
                        activeSection === item.id
                          ? 'bg-gradient-to-r from-teal-400 to-cyan-500 text-slate-950 shadow-lg'
                          : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                      }`}
                      whileHover={{ scale: 1.02, x: 5 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {item.icon}
                      <span className="text-lg">{item.label}</span>
                    </motion.button>
                  ))}
                </motion.div>

                {/* Mobile Menu Footer */}
                <motion.div 
                  variants={mobileItemVariants}
                  className="mt-12 pt-8 border-t border-gray-700/50"
                >
                  <div className="text-center">
                    <p className="text-slate-400 text-sm mb-2">Let's Connect</p>
                    <div className="flex justify-center gap-4">
                      <motion.a
                        href="https://github.com/aziz16abdellaoui"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-slate-800/50 rounded-full text-slate-400 hover:text-white transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <FiCode className="text-xl" />
                      </motion.a>
                      <motion.a
                        href="https://www.linkedin.com/in/abdellaoui-mouhamed-aziz/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-slate-800/50 rounded-full text-slate-400 hover:text-white transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <FiUser className="text-xl" />
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
