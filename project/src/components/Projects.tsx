import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, Github, X, Play } from 'lucide-react';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce platform with real-time inventory management, payment processing, and admin dashboard.",
      longDescription: "Built with React, Node.js, and MongoDB, this comprehensive e-commerce solution features real-time inventory management, secure payment processing with Stripe, advanced search and filtering, user authentication, and a powerful admin dashboard for managing products, orders, and analytics.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
      video: "https://videos.pexels.com/video-files/3195394/3195394-uhd_3840_2160_25fps.mp4",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "Redis"],
      github: "https://github.com",
      live: "https://demo.com",
      category: "Full Stack"
    },
    {
      id: 2,
      title: "AI-Powered Dashboard",
      description: "An intelligent analytics dashboard with machine learning insights and predictive analytics for business intelligence.",
      longDescription: "A sophisticated dashboard leveraging TensorFlow.js for client-side machine learning, featuring predictive analytics, automated report generation, interactive data visualizations, and real-time data processing. Built with React, D3.js, and Python backend.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      video: "https://videos.pexels.com/video-files/3130182/3130182-uhd_3840_2160_30fps.mp4",
      technologies: ["React", "Python", "TensorFlow", "D3.js", "PostgreSQL"],
      github: "https://github.com",
      live: "https://demo.com",
      category: "AI/ML"
    },
    {
      id: 3,
      title: "Real-Time Chat Application",
      description: "A scalable real-time messaging platform with file sharing, video calls, and team collaboration features.",
      longDescription: "Enterprise-grade messaging solution built with React and Node.js, featuring WebRTC video calls, file sharing with drag-and-drop, message encryption, team channels, presence indicators, and mobile-responsive design. Deployed on AWS with auto-scaling capabilities.",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80",
      video: "https://videos.pexels.com/video-files/3191836/3191836-uhd_3840_2160_25fps.mp4",
      technologies: ["React", "Socket.io", "WebRTC", "AWS", "Docker"],
      github: "https://github.com",
      live: "https://demo.com",
      category: "Real-time"
    },
    {
      id: 4,
      title: "Mobile Banking App",
      description: "A secure mobile banking application with biometric authentication and comprehensive financial management tools.",
      longDescription: "Native mobile banking solution with React Native, featuring biometric authentication, real-time transaction monitoring, budget tracking, investment portfolio management, and secure peer-to-peer payments. Integrated with multiple banking APIs and follows PCI DSS compliance.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80",
      video: "https://videos.pexels.com/video-files/3243036/3243036-uhd_3840_2160_30fps.mp4",
      technologies: ["React Native", "Node.js", "PostgreSQL", "Blockchain", "AWS"],
      github: "https://github.com",
      live: "https://demo.com",
      category: "Mobile"
    }
  ];

  return (
    <div ref={ref} className="relative min-h-screen flex items-center justify-center py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-black/60 z-10"></div>
      
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-green-400 to-teal-500 bg-clip-text text-transparent">
            Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-teal-500 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm border border-gray-700/50 hover:border-green-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-green-500/10">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-green-500/90 text-white text-xs font-bold rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-green-500/90 p-3 rounded-full">
                      <Play className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gradient-to-r from-green-600/20 to-teal-600/20 border border-green-500/30 rounded-full text-green-300 text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-3 py-1 bg-gray-700/50 border border-gray-600/50 rounded-full text-gray-400 text-xs font-medium">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Modal */}
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              transition={{ duration: 0.3 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <video
                  src={selectedProject.video}
                  autoPlay
                  loop
                  muted
                  className="w-full h-64 md:h-80 object-cover rounded-t-2xl"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 bg-black/50 p-2 rounded-full hover:bg-black/70 transition-colors"
                >
                  <X className="h-6 w-6 text-white" />
                </button>
              </div>

              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-2">
                      {selectedProject.title}
                    </h3>
                    <span className="px-3 py-1 bg-green-500/20 text-green-400 text-sm font-semibold rounded-full">
                      {selectedProject.category}
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-gray-700 hover:bg-gray-600 rounded-full transition-colors"
                    >
                      <Github className="h-5 w-5 text-white" />
                    </a>
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-green-600 hover:bg-green-500 rounded-full transition-colors"
                    >
                      <ExternalLink className="h-5 w-5 text-white" />
                    </a>
                  </div>
                </div>

                <p className="text-gray-300 leading-relaxed mb-6">
                  {selectedProject.longDescription}
                </p>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-white mb-3">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-gradient-to-r from-green-600/20 to-teal-600/20 border border-green-500/30 rounded-full text-green-300 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Projects;