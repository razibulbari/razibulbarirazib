import image_ffe1ede72da20641588df09c8e051ab073e6eea8 from 'figma:asset/ffe1ede72da20641588df09c8e051ab073e6eea8.png';
import { useState } from 'react';
import { motion } from 'motion/react';
import { Code, Palette, Shield, Github, Linkedin, Mail, ExternalLink, Menu, X } from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with React, Node.js, and secure payment integration',
      image: 'https://images.unsplash.com/photo-1658297063569-162817482fb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjB3ZWJzaXRlfGVufDF8fHx8MTc2MjY0MDgwOXww&ixlib=rb-4.1.0&q=80&w=1080',
      link: '#',
      github: '#'
    },
    {
      title: 'Mobile Design System',
      description: 'Comprehensive UI/UX design system for cross-platform mobile applications',
      image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ258ZW58MXx8fHwxNzYyNjg2MDU2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      link: '#',
      github: '#'
    },
    {
      title: 'Security Dashboard',
      description: 'Real-time cyber security monitoring dashboard with threat detection',
      image: 'https://images.unsplash.com/photo-1655036387197-566206c80980?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlciUyMHNlY3VyaXR5JTIwZGFzaGJvYXJkfGVufDF8fHx8MTc2MjY4NzcyNnww&ixlib=rb-4.1.0&q=80&w=1080',
      link: '#',
      github: '#'
    },
    {
      title: 'Portfolio Website',
      description: 'Modern portfolio website with stunning animations and interactions',
      image: 'https://images.unsplash.com/photo-1649000808933-1f4aac7cad9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0Zm9saW8lMjB3ZWJzaXRlJTIwZGVzaWdufGVufDF8fHx8MTc2MjY3Mzk0Mnww&ixlib=rb-4.1.0&q=80&w=1080',
      link: '#',
      github: '#'
    },
    {
      title: 'Web Development Hub',
      description: 'Collaborative platform for developers with code sharing and reviews',
      image: 'https://images.unsplash.com/photo-1627634771121-fa3db5779f60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMHByb2plY3R8ZW58MXx8fHwxNzYyNjYwNjExfDA&ixlib=rb-4.1.0&q=80&w=1080',
      link: '#',
      github: '#'
    },
    {
      title: 'Design Tool Integration',
      description: 'Figma plugin for seamless design-to-code workflow automation',
      image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ258ZW58MXx8fHwxNzYyNjg2MDU2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      link: '#',
      github: '#'
    }
  ];

  return (
    <div className="min-h-screen bg-[#111111] text-[#F7F7F7]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#111111]/80 backdrop-blur-lg border-b border-[#FFB800]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-[#FFB800] to-[#FF8C00] rounded-lg flex items-center justify-center">
                <span className="text-[#111111]">RB</span>
              </div>
              <span className="hidden sm:block">Razibul B. Razib</span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('about')} className="hover:text-[#FFB800] transition-colors">
                About
              </button>
              <button onClick={() => scrollToSection('skills')} className="hover:text-[#FFB800] transition-colors">
                Skills
              </button>
              <button onClick={() => scrollToSection('projects')} className="hover:text-[#FFB800] transition-colors">
                Projects
              </button>
              <button onClick={() => scrollToSection('contact')} className="hover:text-[#FFB800] transition-colors">
                Contact
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-[#1a1a1a] rounded-lg transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-[#1a1a1a] border-t border-[#FFB800]/20"
          >
            <div className="px-4 py-4 space-y-2">
              <button
                onClick={() => scrollToSection('about')}
                className="block w-full text-left px-4 py-2 hover:bg-[#2a2a2a] rounded-lg transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('skills')}
                className="block w-full text-left px-4 py-2 hover:bg-[#2a2a2a] rounded-lg transition-colors"
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="block w-full text-left px-4 py-2 hover:bg-[#2a2a2a] rounded-lg transition-colors"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left px-4 py-2 hover:bg-[#2a2a2a] rounded-lg transition-colors"
              >
                Contact
              </button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFB800]/5 via-transparent to-transparent" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FFB800]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#FF8C00]/10 rounded-full blur-3xl" />
          {/* Subtle Circuit Pattern */}
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: `linear-gradient(#FFB800 1px, transparent 1px), linear-gradient(90deg, #FFB800 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex-1 text-center lg:text-left"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block mb-4 px-4 py-2 bg-[#FFB800]/10 border border-[#FFB800]/30 rounded-full"
              >
                <span className="text-[#FFB800]">Available for Freelance</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-6"
              >
                <span className="block text-5xl sm:text-6xl lg:text-7xl mb-2">Razibul B. Razib</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-8"
              >
                <p className="text-xl sm:text-2xl text-[#CCCCCC] mb-2">
                  Web Developer · UI/UX Designer · Cyber Security Specialist
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-lg text-[#CCCCCC] mb-8 max-w-2xl mx-auto lg:mx-0"
              >
                Crafting secure, beautiful, and performant digital experiences with a blend of technical mastery and creative innovation.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              >
                <button
                  onClick={() => scrollToSection('contact')}
                  className="group relative px-8 py-4 bg-[#FFB800] text-[#111111] rounded-lg overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,184,0,0.5)] hover:scale-105"
                >
                  <span className="relative z-10">Hire Me</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#FFB800] to-[#FF8C00] opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
                <button
                  onClick={() => scrollToSection('projects')}
                  className="px-8 py-4 border-2 border-[#FFB800] text-[#FFB800] rounded-lg hover:bg-[#FFB800]/10 transition-all duration-300"
                >
                  View Projects
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex items-center justify-center lg:justify-start gap-4 mt-8"
              >
                <a href="#" className="p-3 bg-[#1a1a1a] rounded-lg hover:bg-[#FFB800]/20 hover:text-[#FFB800] transition-all duration-300 hover:scale-110">
                  <Github className="w-5 h-5" />
                </a>
                <a href="#" className="p-3 bg-[#1a1a1a] rounded-lg hover:bg-[#FFB800]/20 hover:text-[#FFB800] transition-all duration-300 hover:scale-110">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="p-3 bg-[#1a1a1a] rounded-lg hover:bg-[#FFB800]/20 hover:text-[#FFB800] transition-all duration-300 hover:scale-110">
                  <Mail className="w-5 h-5" />
                </a>
              </motion.div>
            </motion.div>

            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="relative w-72 h-72 sm:w-96 sm:h-96">
                {/* Animated Border */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FFB800] via-[#FF8C00] to-[#FFB800] animate-spin-slow" style={{ animationDuration: '8s' }} />
                <div className="absolute inset-2 rounded-full bg-[#111111] flex items-center justify-center overflow-hidden">
                  <ImageWithFallback
                    src={image_ffe1ede72da20641588df09c8e051ab073e6eea8}
                    alt="Razibul B. Razib"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-[#FFB800] rounded-full flex items-start justify-center p-2"
          >
            <motion.div className="w-1 h-2 bg-[#FFB800] rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl mb-4 text-center">
              About <span className="text-[#FFB800]">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#FFB800] to-[#FF8C00] mx-auto mb-16" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden border border-[#FFB800]/20 hover:border-[#FFB800]/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,184,0,0.2)]">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1627634771121-fa3db5779f60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMHByb2plY3R8ZW58MXx8fHwxNzYyNjYwNjExfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Workspace"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-6"
            >
              <h3 className="text-3xl">
                Passionate about creating <span className="text-[#FFB800]">exceptional digital experiences</span>
              </h3>
              <p className="text-[#CCCCCC] leading-relaxed">
                I'm a multidisciplinary developer and designer who bridges the gap between aesthetics and functionality. 
                With expertise in web development, UI/UX design, and cybersecurity, I create digital solutions that are 
                not only visually stunning but also secure and performant.
              </p>
              <p className="text-[#CCCCCC] leading-relaxed">
                My approach combines technical precision with creative innovation, ensuring every project delivers 
                exceptional user experiences while maintaining the highest security standards. I believe in crafting 
                solutions that tell stories, solve problems, and push boundaries.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="text-center p-4 bg-[#1a1a1a] rounded-lg border border-[#FFB800]/20">
                  <div className="text-3xl text-[#FFB800] mb-2">50+</div>
                  <div className="text-sm text-[#CCCCCC]">Projects</div>
                </div>
                <div className="text-center p-4 bg-[#1a1a1a] rounded-lg border border-[#FFB800]/20">
                  <div className="text-3xl text-[#FFB800] mb-2">30+</div>
                  <div className="text-sm text-[#CCCCCC]">Clients</div>
                </div>
                <div className="text-center p-4 bg-[#1a1a1a] rounded-lg border border-[#FFB800]/20">
                  <div className="text-3xl text-[#FFB800] mb-2">5+</div>
                  <div className="text-sm text-[#CCCCCC]">Years</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl mb-4 text-center">
              What I <span className="text-[#FFB800]">Do</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#FFB800] to-[#FF8C00] mx-auto mb-16" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
              {
                icon: Code,
                title: 'Web Development',
                description: 'I make stunning websites.',
                delay: 0.2
              },
              {
                icon: Palette,
                title: 'Web Design',
                description: 'I design beautiful interfaces.',
                delay: 0.3
              },
              {
                icon: Shield,
                title: 'Cyber Security',
                description: 'I secure digital assets.',
                delay: 0.4
              }
            ].map((skill, index) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: skill.delay }}
                whileHover={{ y: -10 }}
                className="group relative p-8 bg-[#1a1a1a] rounded-2xl border border-[#FFB800]/20 hover:border-[#FFB800] transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,184,0,0.2)]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#FFB800]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#FFB800] to-[#FF8C00] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <skill.icon className="w-8 h-8 text-[#111111]" />
                  </div>
                  <h3 className="text-2xl mb-3">{skill.title}</h3>
                  <p className="text-[#CCCCCC]">{skill.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Detailed Service Blocks */}
          <div className="space-y-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid lg:grid-cols-2 gap-8 items-center p-8 lg:p-12 bg-gradient-to-r from-[#1a1a1a] to-[#111111] rounded-2xl border border-[#FFB800]/20"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Code className="w-8 h-8 text-[#FFB800]" />
                  <h3 className="text-3xl">Web Development</h3>
                </div>
                <p className="text-[#CCCCCC] leading-relaxed">
                  I build high-performance web applications using modern frameworks and technologies. From responsive 
                  front-ends to robust back-end systems, I deliver scalable solutions that meet your business needs. 
                  My code is clean, maintainable, and optimized for performance.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {['React', 'TypeScript', 'Node.js', 'Next.js', 'TailwindCSS', 'REST APIs'].map((tech) => (
                  <div key={tech} className="p-3 bg-[#111111] rounded-lg border border-[#FFB800]/20 text-center hover:border-[#FFB800] transition-colors">
                    {tech}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid lg:grid-cols-2 gap-8 items-center p-8 lg:p-12 bg-gradient-to-r from-[#111111] to-[#1a1a1a] rounded-2xl border border-[#FFB800]/20"
            >
              <div className="order-2 lg:order-1 grid grid-cols-2 gap-4">
                {['Figma', 'Adobe XD', 'Sketch', 'Prototyping', 'User Research', 'Wireframing'].map((skill) => (
                  <div key={skill} className="p-3 bg-[#111111] rounded-lg border border-[#FFB800]/20 text-center hover:border-[#FFB800] transition-colors">
                    {skill}
                  </div>
                ))}
              </div>
              <div className="order-1 lg:order-2">
                <div className="flex items-center gap-3 mb-4">
                  <Palette className="w-8 h-8 text-[#FFB800]" />
                  <h3 className="text-3xl">Web Design</h3>
                </div>
                <p className="text-[#CCCCCC] leading-relaxed">
                  I create beautiful, intuitive interfaces that delight users and drive engagement. My design process 
                  focuses on user experience, accessibility, and brand consistency. Every pixel is crafted with purpose, 
                  ensuring your digital presence stands out.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid lg:grid-cols-2 gap-8 items-center p-8 lg:p-12 bg-gradient-to-r from-[#1a1a1a] to-[#111111] rounded-2xl border border-[#FFB800]/20"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="w-8 h-8 text-[#FFB800]" />
                  <h3 className="text-3xl">Cyber Security</h3>
                </div>
                <p className="text-[#CCCCCC] leading-relaxed">
                  I implement robust security measures to protect your digital assets from threats. From secure 
                  authentication systems to vulnerability assessments, I ensure your applications are fortified 
                  against attacks while maintaining optimal performance.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {['Penetration Testing', 'OWASP', 'SSL/TLS', 'OAuth', 'Encryption', 'Security Audits'].map((practice) => (
                  <div key={practice} className="p-3 bg-[#111111] rounded-lg border border-[#FFB800]/20 text-center hover:border-[#FFB800] transition-colors">
                    {practice}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0a0a0a] to-[#111111]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl mb-4 text-center">
              Recent <span className="text-[#FFB800]">Projects</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#FFB800] to-[#FF8C00] mx-auto mb-16" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative bg-[#1a1a1a] rounded-2xl overflow-hidden border border-[#FFB800]/20 hover:border-[#FFB800] transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,184,0,0.2)]"
              >
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a
                      href={project.link}
                      className="p-3 bg-[#FFB800] text-[#111111] rounded-lg hover:bg-[#FFB800]/80 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                    <a
                      href={project.github}
                      className="p-3 bg-[#FFB800] text-[#111111] rounded-lg hover:bg-[#FFB800]/80 transition-colors"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl mb-2 group-hover:text-[#FFB800] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[#CCCCCC]">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#111111]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl mb-4 text-center">
              Get In <span className="text-[#FFB800]">Touch</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#FFB800] to-[#FF8C00] mx-auto mb-8" />
            <p className="text-center text-[#CCCCCC] mb-16">
              Have a project in mind? Let's work together to create something amazing.
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-6 p-8 bg-[#1a1a1a] rounded-2xl border border-[#FFB800]/20"
          >
            <div>
              <label htmlFor="name" className="block mb-2 text-[#F7F7F7]">
                Name
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-[#111111] border border-[#FFB800]/20 rounded-lg focus:outline-none focus:border-[#FFB800] transition-colors text-[#F7F7F7]"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block mb-2 text-[#F7F7F7]">
                Email
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-[#111111] border border-[#FFB800]/20 rounded-lg focus:outline-none focus:border-[#FFB800] transition-colors text-[#F7F7F7]"
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block mb-2 text-[#F7F7F7]">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={6}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 bg-[#111111] border border-[#FFB800]/20 rounded-lg focus:outline-none focus:border-[#FFB800] transition-colors text-[#F7F7F7] resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#FFB800] text-[#111111] rounded-lg hover:bg-[#FFB800]/90 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,184,0,0.5)] hover:scale-[1.02]"
            >
              Send Message
            </button>
          </motion.form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a] border-t border-[#FFB800]/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#FFB800] to-[#FF8C00] rounded-lg flex items-center justify-center">
                <span className="text-[#111111]">RB</span>
              </div>
              <span>Razibul B. Razib</span>
            </div>

            <p className="text-[#CCCCCC] text-center">
              Built with caffeine, bugs, and occasional brilliance.
            </p>

            <div className="flex items-center gap-4">
              <a href="#" className="p-3 bg-[#1a1a1a] rounded-lg hover:bg-[#FFB800]/20 hover:text-[#FFB800] transition-all duration-300">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 bg-[#1a1a1a] rounded-lg hover:bg-[#FFB800]/20 hover:text-[#FFB800] transition-all duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 bg-[#1a1a1a] rounded-lg hover:bg-[#FFB800]/20 hover:text-[#FFB800] transition-all duration-300">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-[#FFB800]/20 text-center text-[#CCCCCC]">
            <p>© 2025 Razibul B. Razib. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
}
