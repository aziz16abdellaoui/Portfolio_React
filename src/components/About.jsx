import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiShield, FiServer, FiDatabase, FiTool, FiGithub, FiLinkedin } from 'react-icons/fi';
import { HiLightningBolt } from 'react-icons/hi';
import { summary, skills } from '../constants';
import profileImage from '../assets/1751722052130.png';

const About = () => {
  const skillCategories = [
    {
      title: 'Development',
      icon: <FiCode className="text-2xl" />,
      skills: skills.development,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Cybersecurity',
      icon: <FiShield className="text-2xl" />,
      skills: skills.security,
      color: 'from-red-500 to-pink-500'
    },
    {
      title: 'Data & Automation',
      icon: <FiServer className="text-2xl" />,
      skills: skills.dataAndBI,
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Cloud & Security Tools',
      icon: <FiDatabase className="text-2xl" />,
      skills: skills.cloudAndTools,
      color: 'from-purple-500 to-indigo-500'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 via-black to-gray-800 py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            About <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          {/* Left Column - About Text */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Professional Photo Section */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 text-center group">
              <div className="relative w-40 h-40 mx-auto mb-6">
                {/* Animated gradient border */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 via-purple-600 to-blue-500 animate-pulse p-1">
                  <div className="w-full h-full bg-gray-800 rounded-2xl"></div>
                </div>
                {/* Profile image */}
                <div className="absolute inset-2 rounded-xl overflow-hidden shadow-xl">
                  <img 
                    src={profileImage}
                    alt="Mohamed Aziz Abdellaoui - Cybersecurity Professional"
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{summary.title}</h3>
              <p className="text-blue-400 font-semibold">Based in {summary.location}</p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-4">
                  <HiLightningBolt className="text-2xl text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">Who I Am</h3>
              </div>
              
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                I am a recent Information Technology graduate from ENET'Com focused on junior Cybersecurity Analyst,
                SOC Analyst, IT Security, and Security Automation roles. I recently completed an End of Studies
                Internship in Security Automation and Data Monitoring at Amaris Consulting.
              </p>

              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                My recent work includes building a 10+ module vulnerability scanning platform, running 25+ subdomain
                assessments, and engineering SOC-style dashboards with IDS alerting, secure API handling, and
                CVSS-based remediation prioritization.
              </p>

              <div className="flex gap-4">
                <motion.a
                  href={summary.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FiLinkedin /> Connect
                </motion.a>
                
                <motion.a
                  href={summary.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FiGithub /> GitHub
                </motion.a>
              </div>
            </div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-4 md:gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={itemVariants} className="text-center bg-gray-800/30 backdrop-blur-sm rounded-xl p-4 md:p-6 border border-gray-700">
                <div className="text-2xl md:text-3xl font-bold text-blue-400 mb-1 md:mb-2">5+</div>
                <div className="text-xs md:text-base text-gray-400">Projects</div>
              </motion.div>
              
              <motion.div variants={itemVariants} className="text-center bg-gray-800/30 backdrop-blur-sm rounded-xl p-4 md:p-6 border border-gray-700">
                <div className="text-2xl md:text-3xl font-bold text-green-400 mb-1 md:mb-2">3</div>
                <div className="text-xs md:text-base text-gray-400">Internships</div>
              </motion.div>

              <motion.div variants={itemVariants} className="text-center bg-gray-800/30 backdrop-blur-sm rounded-xl p-4 md:p-6 border border-gray-700">
                <div className="text-2xl md:text-3xl font-bold text-purple-400 mb-1 md:mb-2">25+</div>
                <div className="text-xs md:text-base text-gray-400">Skills</div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Column - Skills */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mr-4">
                <FiTool className="text-2xl text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white">Technical Skills</h3>
            </div>

            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center mb-4">
                  <div className={`w-10 h-10 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center mr-3`}>
                    {category.icon}
                  </div>
                  <h4 className="text-lg font-semibold text-white">{category.title}</h4>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      className="px-3 py-1 bg-gray-700/50 text-gray-300 rounded-full text-sm border border-gray-600 hover:border-blue-500 hover:text-blue-400 transition-all duration-300"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.8 + index * 0.1 + skillIndex * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Specializations */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <h3 className="text-3xl font-bold text-white mb-12">Core Specializations</h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              className="bg-gradient-to-br from-red-900/50 to-red-800/30 backdrop-blur-sm rounded-2xl p-8 border border-red-500/30 hover:border-red-400/50 transition-all duration-300"
              whileHover={{ scale: 1.05, rotateY: 5 }}
            >
              <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiShield className="text-3xl text-white" />
              </div>
              <h4 className="text-xl font-bold text-white mb-4">Vulnerability Assessment</h4>
              <p className="text-gray-300">Scanning, triaging, and reporting web application and network vulnerabilities with CVSS-based prioritization.</p>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-blue-900/50 to-blue-800/30 backdrop-blur-sm rounded-2xl p-8 border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300"
              whileHover={{ scale: 1.05, rotateY: -5 }}
            >
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiCode className="text-3xl text-white" />
              </div>
              <h4 className="text-xl font-bold text-white mb-4">Security Automation</h4>
              <p className="text-gray-300">Python and Flask automation for data collection, secure APIs, and end-to-end monitoring pipelines.</p>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-green-900/50 to-green-800/30 backdrop-blur-sm rounded-2xl p-8 border border-green-500/30 hover:border-green-400/50 transition-all duration-300"
              whileHover={{ scale: 1.05, rotateY: 5 }}
            >
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiServer className="text-3xl text-white" />
              </div>
              <h4 className="text-xl font-bold text-white mb-4">SOC & Monitoring</h4>
              <p className="text-gray-300">SOC-style dashboards, KPI tracking, and IDS alerting for operational visibility and faster response.</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
