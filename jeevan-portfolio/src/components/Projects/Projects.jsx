import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'Real-time Weather Dashboard',
    category: 'React',
    image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=500&q=80',
    desc: 'A dynamic weather app utilizing open APIs to provide real-time forecasting and data visualization.',
    tech: ['React', 'API', 'CSS'],
  },
  {
    id: 2,
    title: 'E-Commerce Backend',
    category: 'Java',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&q=80',
    desc: 'Scalable Spring Boot application handling user auth, product catalogs, and transaction processing.',
    tech: ['Java'],
  },
  {
    id: 3,
    title: 'Task Management System',
    category: 'JavaScript',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=500&q=80',
    desc: 'Interactive Kanban board to manage tasks efficiently with drag-and-drop functionality.',
    tech: ['JavaScript', 'HTML', 'CSS Grid'],
  },
   {
    id: 4,
    title: 'Calculator',
    category: 'HTML',
    image: 'https://th.bing.com/th/id/OIP.Fg_ehNtMXzON-HUvqcK7cAHaHa?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
    desc: 'It is a modern, user-friendly application built to replace traditional physical calculators that people used for solving arithmetic …',
    tech: ['JavaScript', 'HTML', 'CSS Grid'],
  }
];

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'HTML','React', 'Java', 'JavaScript'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="section projects-section">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Featured Projects
      </motion.h2>

      <div className="filter-buttons">
        {filters.map(f => (
          <button 
            key={f} 
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <motion.div layout className="projects-grid">
        <AnimatePresence>
          {filteredProjects.map(project => (
            <motion.div 
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4 }}
              className="project-card"
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <a href="#" className="overlay-btn"><FaExternalLinkAlt /> Demo</a>
                  <a href="#" className="overlay-btn"><FaGithub /> Code</a>
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="project-tech">
                  {project.tech.map((t, i) => <span key={i} className="tech-badge">{t}</span>)}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Projects;