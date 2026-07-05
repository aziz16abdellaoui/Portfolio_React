import React from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiExternalLink, FiBriefcase, FiAward, FiTrendingUp } from 'react-icons/fi';
import { HiOutlineBadgeCheck } from 'react-icons/hi';
import { experiences } from '../constants';

const ExperienceCard = ({ experience, index, isLast }) => {
  const cardVariants = {
    hidden: { opacity: 0, x: index % 2 === 0 ? -50 : 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.2,
      },
    },
  };

  return (
    <div className="relative">
      {/* Timeline Line */}
      {!isLast && (
        <div className="absolute left-8 top-20 w-0.5 h-full bg-gradient-to-b from-blue-500 to-purple-600 z-0"></div>
      )}
      
      {/* Timeline Dot */}
      <div className="absolute left-6 top-6 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full z-10 border-4 border-gray-900"></div>
      
      {/* Experience Card */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className={`ml-16 mb-12 ${index % 2 === 0 ? 'mr-0' : 'mr-0'}`}
      >
        <motion.div
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 hover:border-gray-500 transition-all duration-500 group"
          whileHover={{ scale: 1.02, y: -5 }}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <motion.div
                className="flex items-center gap-3 mb-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.2 + 0.3 }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <FiBriefcase className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {experience.role}
                  </h3>
                  <div className="flex items-center gap-2 text-gray-400">
                    <span className="text-lg font-semibold text-blue-400">{experience.company}</span>
                    <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full">
                      {experience.type}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Duration and Location */}
              <div className="flex items-center gap-4 text-gray-400 mb-4">
                <div className="flex items-center gap-2">
                  <FiCalendar className="text-sm" />
                  <span className="text-sm font-medium">{experience.duration}</span>
                </div>
              </div>
            </div>

            {/* Company Link */}
            {experience.url && (
              <motion.a
                href={experience.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-700/50 rounded-full text-gray-400 hover:text-white hover:bg-gray-600/50 transition-all duration-300"
                whileHover={{ scale: 1.1, rotate: 15 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiExternalLink className="text-lg" />
              </motion.a>
            )}
          </div>

          {/* Responsibilities */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 + 0.5 }}
          >
            <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <FiTrendingUp className="text-blue-400" />
              Key Responsibilities & Achievements
            </h4>
            <ul className="space-y-3">
              {experience.points.map((point, pointIndex) => (
                <motion.li
                  key={pointIndex}
                  className="flex items-start gap-3 text-gray-300 leading-relaxed"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2 + 0.7 + pointIndex * 0.1 }}
                >
                  <HiOutlineBadgeCheck className="text-green-400 mt-1 flex-shrink-0" />
                  <span className="text-sm">{point}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Skills Tags */}
          <motion.div
            className="flex flex-wrap gap-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 + 0.9 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <FiAward className="text-yellow-400 text-sm" />
              <span className="text-sm font-medium text-gray-400">Skills Gained:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {experience.skills.map((skill, skillIndex) => (
                <motion.span
                  key={skill}
                  className="px-3 py-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 text-xs rounded-full border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.2 + 1.1 + skillIndex * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

const Experience = () => {
  return (
    <div className="bg-gradient-to-br from-gray-900 via-black to-gray-800 py-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Professional <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">Journey</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            My professional journey across security automation, vulnerability assessment, SOC monitoring, and IT
            infrastructure, built through hands-on internships and measurable security outcomes.
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="relative">
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={experience.company}
              experience={experience}
              index={index}
              isLast={index === experiences.length - 1}
            />
          ))}
        </div>

        {/* Career Summary Stats */}
        <motion.div
          className="mt-16 grid md:grid-cols-3 gap-6 md:gap-8 px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="text-center bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gray-700">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiBriefcase className="text-xl md:text-2xl text-white" />
            </div>
            <div className="text-2xl md:text-3xl font-bold text-white mb-2">3</div>
            <div className="text-sm md:text-base text-gray-400">Internships</div>
          </div>

          <div className="text-center bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gray-700">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiTrendingUp className="text-xl md:text-2xl text-white" />
            </div>
            <div className="text-2xl md:text-3xl font-bold text-white mb-2">7+</div>
            <div className="text-sm md:text-base text-gray-400">Months Experience</div>
          </div>

          <div className="text-center bg-gray-800/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gray-700">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiAward className="text-xl md:text-2xl text-white" />
            </div>
            <div className="text-2xl md:text-3xl font-bold text-white mb-2">25+</div>
            <div className="text-sm md:text-base text-gray-400">Skills Acquired</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Experience;
