import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiShield, FiServer, FiDatabase, FiTool, FiGithub, FiLinkedin } from 'react-icons/fi';
import { HiLightningBolt } from 'react-icons/hi';
import { summary, skills } from '../constants';
import profileImage from '../assets/portrait-alt.jpg';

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
    <div className="bg-[#0e1419] py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            About <span className="bg-gradient-to-r from-teal-300 to-cyan-300 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-cyan-400 mx-auto mb-8"></div>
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
            <div className="bg-slate-900/60 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 text-center group">
              <div className="relative w-40 h-40 mx-auto mb-6">
                {/* Animated gradient border */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-teal-400 via-cyan-500 to-amber-300 animate-pulse p-1">
                  <div className="w-full h-full bg-slate-900 rounded-2xl"></div>
                </div>
                {/* Profile image */}
                <div className="absolute inset-2 rounded-xl overflow-hidden shadow-xl">
                  <img 
                    src={profileImage}
                    alt="Mohamed Aziz Abdellaoui - Cybersecurity Professional"
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{summary.title}</h3>
              <p className="text-teal-300 font-semibold">Based in {summary.location}</p>
            </div>

            <div className="bg-slate-900/60 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full flex items-center justify-center mr-4">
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
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 rounded-lg hover:brightness-110 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FiLinkedin /> Connect
                </motion.a>
                
                <motion.a
                  href={summary.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-all duration-300"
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
              <motion.div variants={itemVariants} className="text-center bg-slate-900/50 backdrop-blur-sm rounded-xl p-4 md:p-6 border border-slate-700">
                <div className="text-2xl md:text-3xl font-bold text-teal-300 mb-1 md:mb-2">5+</div>
                <div className="text-xs md:text-base text-gray-400">Projects</div>
              </motion.div>
              
              <motion.div variants={itemVariants} className="text-center bg-slate-900/50 backdrop-blur-sm rounded-xl p-4 md:p-6 border border-slate-700">
                <div className="text-2xl md:text-3xl font-bold text-cyan-300 mb-1 md:mb-2">3</div>
                <div className="text-xs md:text-base text-gray-400">Internships</div>
              </motion.div>

              <motion.div variants={itemVariants} className="text-center bg-slate-900/50 backdrop-blur-sm rounded-xl p-4 md:p-6 border border-slate-700">
                <div className="text-2xl md:text-3xl font-bold text-amber-300 mb-1 md:mb-2">25+</div>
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
                className="bg-slate-900/55 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-teal-400/40 transition-all duration-300"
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
                      className="px-3 py-1 bg-slate-700/50 text-gray-300 rounded-full text-sm border border-slate-600 hover:border-teal-400 hover:text-teal-300 transition-all duration-300"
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
              className="bg-gradient-to-br from-slate-900/80 to-[#111922] backdrop-blur-sm rounded-2xl p-8 border border-teal-400/20 hover:border-teal-300/50 transition-all duration-300"
              whileHover={{ scale: 1.05, rotateY: 5 }}
            >
              <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiShield className="text-3xl text-slate-900" />
              </div>
              <h4 className="text-xl font-bold text-white mb-4">Vulnerability Assessment</h4>
              <p className="text-gray-300">Scanning, triaging, and reporting web application and network vulnerabilities with CVSS-based prioritization.</p>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-slate-900/80 to-[#111922] backdrop-blur-sm rounded-2xl p-8 border border-cyan-400/20 hover:border-cyan-300/50 transition-all duration-300"
              whileHover={{ scale: 1.05, rotateY: -5 }}
            >
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiCode className="text-3xl text-slate-900" />
              </div>
              <h4 className="text-xl font-bold text-white mb-4">Security Automation</h4>
              <p className="text-gray-300">Python and Flask automation for data collection, secure APIs, and end-to-end monitoring pipelines.</p>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-slate-900/80 to-[#111922] backdrop-blur-sm rounded-2xl p-8 border border-amber-400/20 hover:border-amber-300/50 transition-all duration-300"
              whileHover={{ scale: 1.05, rotateY: 5 }}
            >
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiServer className="text-3xl text-slate-900" />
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
