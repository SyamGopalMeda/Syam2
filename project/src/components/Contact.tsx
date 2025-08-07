import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter } from 'lucide-react';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [focusedField, setFocusedField] = useState('');

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      label: "Email",
      value: "hello@example.com",
      href: "mailto:hello@example.com"
    },
    {
      icon: <Phone className="h-6 w-6" />,
      label: "Phone",
      value: "+1 (555) 123-4567",
      href: "tel:+15551234567"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      label: "Location",
      value: "San Francisco, CA",
      href: "#"
    }
  ];

  const socialLinks = [
    {
      icon: <Github className="h-6 w-6" />,
      label: "GitHub",
      href: "https://github.com"
    },
    {
      icon: <Linkedin className="h-6 w-6" />,
      label: "LinkedIn",
      href: "https://linkedin.com"
    },
    {
      icon: <Twitter className="h-6 w-6" />,
      label: "Twitter",
      href: "https://twitter.com"
    }
  ];

  return (
    <div ref={ref} className="relative min-h-screen flex items-center justify-center py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/95 to-black/80 z-10"></div>
      
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-rose-500 bg-clip-text text-transparent">
            Let's Work Together
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-rose-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to bring your next project to life? Let's discuss how we can create something amazing together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50"
          >
            <h3 className="text-2xl font-bold text-white mb-8">Send Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField('')}
                  className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-4 text-white placeholder-transparent focus:border-pink-500 focus:outline-none transition-all duration-300"
                  placeholder="Your Name"
                  required
                />
                <motion.label
                  initial={false}
                  animate={{
                    y: formData.name || focusedField === 'name' ? -10 : 12,
                    scale: formData.name || focusedField === 'name' ? 0.85 : 1,
                    color: focusedField === 'name' ? '#ec4899' : '#9ca3af'
                  }}
                  className="absolute left-4 top-0 text-gray-400 pointer-events-none origin-left transition-all duration-300"
                >
                  Your Name
                </motion.label>
              </div>

              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField('')}
                  className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-4 text-white placeholder-transparent focus:border-pink-500 focus:outline-none transition-all duration-300"
                  placeholder="Your Email"
                  required
                />
                <motion.label
                  initial={false}
                  animate={{
                    y: formData.email || focusedField === 'email' ? -10 : 12,
                    scale: formData.email || focusedField === 'email' ? 0.85 : 1,
                    color: focusedField === 'email' ? '#ec4899' : '#9ca3af'
                  }}
                  className="absolute left-4 top-0 text-gray-400 pointer-events-none origin-left transition-all duration-300"
                >
                  Your Email
                </motion.label>
              </div>

              <div className="relative">
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('subject')}
                  onBlur={() => setFocusedField('')}
                  className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-4 text-white placeholder-transparent focus:border-pink-500 focus:outline-none transition-all duration-300"
                  placeholder="Subject"
                  required
                />
                <motion.label
                  initial={false}
                  animate={{
                    y: formData.subject || focusedField === 'subject' ? -10 : 12,
                    scale: formData.subject || focusedField === 'subject' ? 0.85 : 1,
                    color: focusedField === 'subject' ? '#ec4899' : '#9ca3af'
                  }}
                  className="absolute left-4 top-0 text-gray-400 pointer-events-none origin-left transition-all duration-300"
                >
                  Subject
                </motion.label>
              </div>

              <div className="relative">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField('')}
                  rows={6}
                  className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-4 text-white placeholder-transparent focus:border-pink-500 focus:outline-none transition-all duration-300 resize-none"
                  placeholder="Your Message"
                  required
                />
                <motion.label
                  initial={false}
                  animate={{
                    y: formData.message || focusedField === 'message' ? -10 : 12,
                    scale: formData.message || focusedField === 'message' ? 0.85 : 1,
                    color: focusedField === 'message' ? '#ec4899' : '#9ca3af'
                  }}
                  className="absolute left-4 top-0 text-gray-400 pointer-events-none origin-left transition-all duration-300"
                >
                  Your Message
                </motion.label>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-gradient-to-r from-pink-600 to-rose-600 text-white font-semibold py-4 rounded-lg hover:shadow-2xl hover:shadow-pink-500/25 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Send Message</span>
                <Send className="h-5 w-5" />
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Get In Touch</h3>
              <p className="text-gray-300 leading-relaxed mb-8">
                I'm always interested in hearing about new opportunities and exciting projects. 
                Whether you're a startup looking to build your first product or an established 
                company wanting to innovate, I'd love to help bring your vision to life.
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={info.label}
                  href={info.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
                  className="flex items-center space-x-4 p-4 bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-lg border border-gray-700/50 hover:border-pink-500/50 transition-all duration-300 group"
                >
                  <div className="p-3 bg-gradient-to-r from-pink-600 to-rose-600 rounded-lg text-white group-hover:scale-110 transition-transform duration-300">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">{info.label}</h4>
                    <p className="text-gray-400">{info.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Follow Me</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.8 + index * 0.1 }}
                    className="p-3 bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-lg border border-gray-700/50 hover:border-pink-500/50 text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-110"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;