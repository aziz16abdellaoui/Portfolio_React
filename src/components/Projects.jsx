import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiCode, FiStar, FiEye } from "react-icons/fi";
import { projects } from '../constants';

const ProjectCard = ({ project, index }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 hover:border-gray-500 transition-all duration-500 group"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -10, scale: 1.02 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Project Image */}
            <div className="relative overflow-hidden h-48 bg-gradient-to-br from-blue-900/20 to-purple-900/20">
                <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isHovered ? 1 : 0.7 }}
                    transition={{ duration: 0.3 }}
                />
                
                {/* Action Buttons */}
                <motion.div
                    className="absolute top-4 right-4 flex gap-2"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
                    transition={{ duration: 0.3 }}
                >
                    <motion.a
                        href={project.git}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition-all duration-300"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <FiGithub className="text-lg" />
                    </motion.a>
                    
                    {project.live && (
                        <motion.a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 bg-blue-500/50 backdrop-blur-sm rounded-full text-white hover:bg-blue-500/70 transition-all duration-300"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FiExternalLink className="text-lg" />
                        </motion.a>
                    )}
                </motion.div>

                {/* Project Category */}
                <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold rounded-full">
                        {project.technologies[0]}
                    </span>
                </div>
            </div>

            {/* Project Content */}
            <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                    <motion.h3
                        className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300"
                        layoutId={`title-${index}`}
                    >
                        {project.title}
                    </motion.h3>
                    <div className="flex items-center gap-1 text-yellow-400">
                        <FiStar className="text-sm" />
                        <span className="text-sm">Featured</span>
                    </div>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                </p>

                {/* Features */}
                {project.features && (
                    <motion.div
                        className="mb-4"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ 
                            opacity: isHovered ? 1 : 0, 
                            height: isHovered ? 'auto' : 0 
                        }}
                        transition={{ duration: 0.3 }}
                    >
                        <h4 className="text-sm font-semibold text-blue-400 mb-2">Key Features:</h4>
                        <ul className="text-xs text-gray-400 space-y-1">
                            {project.features.slice(0, 3).map((feature, i) => (
                                <li key={i} className="flex items-center gap-2">
                                    <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                )}

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 4).map((tech, i) => (
                        <motion.span
                            key={tech}
                            className="px-3 py-1 bg-gray-700/50 text-gray-300 text-xs rounded-full border border-gray-600 hover:border-blue-500 hover:text-blue-400 transition-all duration-300"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: 0.5 + i * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                        >
                            {tech}
                        </motion.span>
                    ))}
                    {project.technologies.length > 4 && (
                        <span className="px-3 py-1 bg-gray-700/30 text-gray-500 text-xs rounded-full">
                            +{project.technologies.length - 4} more
                        </span>
                    )}
                </div>

                {/* Action Links */}
                <div className="flex gap-3">
                    <motion.a
                        href={project.git}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-700/50 text-gray-300 rounded-lg hover:bg-gray-600/50 hover:text-white transition-all duration-300 border border-gray-600 hover:border-gray-500"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <FiCode className="text-sm" />
                        <span className="text-sm">Code</span>
                    </motion.a>
                    
                    {project.live && (
                        <motion.a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <FiEye className="text-sm" />
                            <span className="text-sm">Live Demo</span>
                        </motion.a>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const [filter, setFilter] = useState('all');
    const categories = ['all', 'React', 'Python', 'AI/ML', 'Cybersecurity'];

    const filteredProjects = filter === 'all' 
        ? projects 
        : projects.filter(project => 
            project.technologies.some(tech => 
                tech.toLowerCase().includes(filter.toLowerCase()) ||
                (filter === 'AI/ML' && (tech.toLowerCase().includes('tensorflow') || 
                 tech.toLowerCase().includes('scikit') || tech.toLowerCase().includes('ml') ||
                 tech.toLowerCase().includes('ai'))) ||
                (filter === 'Cybersecurity' && tech.toLowerCase().includes('security'))
            )
        );

    return (
        <div className="bg-gradient-to-br from-gray-900 via-black to-gray-800 py-20">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                        My <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">Projects</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
                    <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                        A showcase of my technical projects, from full-stack web applications to cybersecurity tools and games.
                        Each project represents a learning journey and demonstrates different aspects of my skills.
                    </p>
                </motion.div>

                {/* Filter Buttons */}
                <motion.div
                    className="flex justify-center mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="flex gap-2 p-2 bg-gray-800/50 backdrop-blur-sm rounded-full border border-gray-700">
                        {categories.map((category) => (
                            <motion.button
                                key={category}
                                onClick={() => setFilter(category)}
                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                                    filter === category
                                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                                        : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                                }`}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {category.charAt(0).toUpperCase() + category.slice(1)}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>

                {/* Projects Grid */}
                <motion.div
                    className="grid md:grid-cols-2 xl:grid-cols-3 gap-8"
                    layout
                >
                    {filteredProjects.map((project, index) => (
                        <ProjectCard
                            key={project.title}
                            project={project}
                            index={index}
                        />
                    ))}
                </motion.div>

                {/* Call to Action */}
                <motion.div
                    className="text-center mt-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <p className="text-gray-400 mb-6">Interested in collaborating or learning more about these projects?</p>
                    <motion.a
                        href="#contact"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Let's Connect
                        <FiExternalLink />
                    </motion.a>
                </motion.div>
            </div>
        </div>
    );
};

export default Projects;
