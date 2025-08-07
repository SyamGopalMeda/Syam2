import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import VideoBackground from './components/VideoBackground';

function App() {
  return (
    <div className="relative min-h-screen bg-gray-900 text-white overflow-x-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen">
        <VideoBackground 
          src="https://videos.pexels.com/video-files/3129957/3129957-uhd_3840_2160_30fps.mp4"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <Hero />
      </section>

      {/* About Section */}
      <section id="about" className="relative min-h-screen">
        <VideoBackground 
          src="https://videos.pexels.com/video-files/855564/855564-hd_1920_1080_25fps.mp4"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <About />
      </section>

      {/* Experience Section */}
      <section id="experience" className="relative min-h-screen">
        <VideoBackground 
          src="https://videos.pexels.com/video-files/3130284/3130284-uhd_3840_2160_30fps.mp4"
          className="absolute inset-0 w-full h-full object-cover opacity-15"
        />
        <Experience />
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative min-h-screen">
        <VideoBackground 
          src="https://videos.pexels.com/video-files/2278095/2278095-uhd_3840_2160_30fps.mp4"
          className="absolute inset-0 w-full h-full object-cover opacity-10"
        />
        <Projects />
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative min-h-screen">
        <VideoBackground 
          src="https://videos.pexels.com/video-files/3141208/3141208-uhd_3840_2160_30fps.mp4"
          className="absolute inset-0 w-full h-full object-cover opacity-15"
        />
        <Skills />
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative min-h-screen">
        <VideoBackground 
          src="https://videos.pexels.com/video-files/856040/856040-hd_1920_1080_24fps.mp4"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <Contact />
      </section>
    </div>
  );
}

export default App;