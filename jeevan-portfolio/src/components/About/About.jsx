import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        About Me
      </motion.h2>
      
      <div className="about-content">
        <motion.div 
          className="about-image"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="floating-border">
            <img src="https://img.freepik.com/premium-vector/male-face-avatar-icon-set-flat-design-social-media-profiles_1281173-3806.jpg?w=2000" alt="Jeevan" />
          </div>
        </motion.div>

        <motion.div 
          className="about-text"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p>
            Hello! I'm Jeevan, a Computer Science student passionate about coding, mathematics, and engineering. I specialize in building user-friendly applications that bridge the gap between complex theory and real-world implementation.
          </p>
          <p>
            My journey into tech is driven by an absolute love for problem-solving. Whether it's architecting a robust backend in Java or crafting a fluid user interface in React, I thrive on the challenge of continuous learning.
          </p>
          <ul className="about-highlights">
            <li>✓ Passion for web development</li>
            <li>✓ Building user-friendly applications</li>
            <li>✓ Love for problem-solving</li>
            <li>✓ Continuous learning</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default About;