import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      title: "Senior Full Stack Developer",
      company: "Tech Solutions Inc.",
      location: "San Francisco, CA",
      period: "2022 - Present",
      description: "Led development of scalable web applications using React, Node.js, and AWS. Managed a team of 5 developers and implemented CI/CD pipelines that improved deployment efficiency by 60%.",
      technologies: ["React", "Node.js", "TypeScript", "AWS", "MongoDB", "Docker"]
    },
    {
      title: "Full Stack Developer",
      company: "Digital Innovation Lab",
      location: "Austin, TX",
      period: "2020 - 2022",
      description: "Developed and maintained multiple client-facing applications. Collaborated with UX/UI designers to implement responsive designs and improved application performance by 40%.",
      technologies: ["Vue.js", "Python", "PostgreSQL", "Redis", "Kubernetes"]
    },
    {
      title: "Frontend Developer",
      company: "Creative Agency Pro",
      location: "New York, NY",
      period: "2019 - 2020",
      description: "Created interactive web experiences for Fortune 500 clients. Specialized in animation libraries and modern CSS frameworks to deliver engaging user interfaces.",
      technologies: ["JavaScript", "SCSS", "Webpack", "GSAP", "Three.js"]
    },
    {
      title: "Junior Developer",
      company: "StartUp Ventures",
      location: "Boston, MA",
      period: "2018 - 2019",
      description: "Contributed to various startup projects, gaining experience in agile development methodologies and rapid prototyping. Learned modern web technologies and best practices.",
      technologies: ["HTML/CSS", "JavaScript", "React", "Express.js", "MySQL"]
    }
  ];

  return (
    <div ref={ref} className="relative min-h-screen flex items-center justify-center py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-black/50 z-10"></div>
      
      <div className="relative z-20 max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
            Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto"></div>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-0.5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 to-red-500"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`relative mb-12 md:mb-16 md:w-1/2 ${
                index % 2 === 0 ? 'md:pr-12' : 'md:pl-12 md:ml-auto'
              }`}
            >
              {/* Timeline dot */}
              <div className={`absolute w-4 h-4 bg-gradient-to-r from-orange-500 to-red-500 rounded-full border-4 border-gray-900 ${
                index % 2 === 0 
                  ? 'left-2 md:left-auto md:right-0 md:transform md:translate-x-2' 
                  : 'left-2 md:left-0 md:transform md:-translate-x-2'
              } top-6`}></div>

              <div className="ml-12 md:ml-0 bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50 hover:border-orange-500/50 transition-all duration-500 group">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors duration-300">
                      {exp.title}
                    </h3>
                    <div className="flex items-center text-orange-400 mb-2">
                      <Briefcase className="h-4 w-4 mr-2" />
                      <span className="font-semibold">{exp.company}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-400">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <p className="text-gray-300 leading-relaxed mb-6">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-gradient-to-r from-orange-600/20 to-red-600/20 border border-orange-500/30 rounded-full text-orange-300 text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;