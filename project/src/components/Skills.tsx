import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code, Database, Cloud, Palette, Smartphone, Globe } from 'lucide-react';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Code className="h-8 w-8" />,
      skills: [
        { name: "React", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Vue.js", level: 85 },
        { name: "Next.js", level: 88 },
        { name: "Tailwind CSS", level: 92 },
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Backend Development",
      icon: <Database className="h-8 w-8" />,
      skills: [
        { name: "Node.js", level: 93 },
        { name: "Python", level: 88 },
        { name: "Express.js", level: 90 },
        { name: "MongoDB", level: 85 },
        { name: "PostgreSQL", level: 87 },
      ],
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Cloud & DevOps",
      icon: <Cloud className="h-8 w-8" />,
      skills: [
        { name: "AWS", level: 88 },
        { name: "Docker", level: 85 },
        { name: "Kubernetes", level: 80 },
        { name: "CI/CD", level: 87 },
        { name: "Terraform", level: 78 },
      ],
      color: "from-orange-500 to-red-500"
    },
    {
      title: "UI/UX Design",
      icon: <Palette className="h-8 w-8" />,
      skills: [
        { name: "Figma", level: 90 },
        { name: "Adobe XD", level: 85 },
        { name: "Prototyping", level: 88 },
        { name: "User Research", level: 82 },
        { name: "Design Systems", level: 90 },
      ],
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Mobile Development",
      icon: <Smartphone className="h-8 w-8" />,
      skills: [
        { name: "React Native", level: 88 },
        { name: "Flutter", level: 75 },
        { name: "iOS Development", level: 70 },
        { name: "Android Development", level: 72 },
        { name: "PWA", level: 85 },
      ],
      color: "from-indigo-500 to-purple-500"
    },
    {
      title: "Web Technologies",
      icon: <Globe className="h-8 w-8" />,
      skills: [
        { name: "GraphQL", level: 85 },
        { name: "REST APIs", level: 92 },
        { name: "WebSocket", level: 88 },
        { name: "Microservices", level: 83 },
        { name: "Web Security", level: 87 },
      ],
      color: "from-teal-500 to-blue-500"
    },
  ];

  return (
    <div ref={ref} className="relative min-h-screen flex items-center justify-center py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/90 to-black/70 z-10"></div>
      
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm p-6 rounded-2xl border border-gray-700/50 hover:border-indigo-500/50 transition-all duration-500 group"
            >
              <div className="flex items-center mb-6">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${category.color} text-white mr-4 group-hover:scale-110 transition-transform duration-300`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors duration-300">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300 font-medium">{skill.name}</span>
                      <span className="text-gray-400 text-sm">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-700/50 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1.5, delay: index * 0.1 + skillIndex * 0.1 }}
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full shadow-lg`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;