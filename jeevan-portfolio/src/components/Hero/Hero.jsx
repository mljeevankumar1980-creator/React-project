import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const roles = ["Full Stack Web Developer"];
  const [text, setText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const currentRole = roles[roleIndex];
      if (isDeleting) {
        setText(currentRole.substring(0, text.length - 1));
        if (text === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      } else {
        setText(currentRole.substring(0, text.length + 1));
        if (text === currentRole) setTimeout(() => setIsDeleting(true), 1500);
      }
    }, isDeleting ? 50 : 100);
    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  return (
    <section id="home" className="section hero-section">
      <div className="hero-content">
        <motion.div 
          className="hero-text"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h3>Hello, I'm</h3>
          <h1>Jeevan</h1>
          <h2 className="typing-text">A <span>{text}</span><span className="cursor">|</span></h2>
          <p>I build beautiful, fast, and accessible websites that provide exceptional user experiences.</p>
          
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <div className="social-icons">
              <a href="hhttps://github.com/mljeevankumar1980-creator"><FaGithub /></a>
              <a href="https://www.linkedin.com/in/jeevan-ml-0b2a9a384/"><FaLinkedin /></a>
              <a href="mailto:mljeevan01@gmail.com"><FaEnvelope /></a>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="hero-image-container"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="blob-bg"></div>
          <motion.img 
            src="https://img.freepik.com/premium-vector/full-stack-developer-icon-vector-image-can-be-used-ux-ui_120816-167996.jpg"
            animate={{ y: [-10, 10, -10] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;