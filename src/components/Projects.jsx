import { useState } from 'react'
import '../styles/Projects.css'

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-featured online store built with React, Node.js, and MongoDB. Includes cart, payments, and admin dashboard.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    category: 'Full Stack',
    github: 'https://github.com',
    demo: 'https://example.com',
    color: '#6366f1',
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'A drag-and-drop Kanban board for managing projects and tasks with real-time collaboration via WebSockets.',
    tags: ['React', 'TypeScript', 'Socket.io', 'PostgreSQL'],
    category: 'Full Stack',
    github: 'https://github.com',
    demo: 'https://example.com',
    color: '#8b5cf6',
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    description: 'A beautiful weather app with location detection, 7-day forecast, and interactive charts using Chart.js.',
    tags: ['React', 'Chart.js', 'OpenWeather API'],
    category: 'Frontend',
    github: 'https://github.com',
    demo: 'https://example.com',
    color: '#06b6d4',
  },
  {
    id: 4,
    title: 'REST API Service',
    description: 'A scalable RESTful API with authentication, rate limiting, and comprehensive documentation using Swagger.',
    tags: ['Node.js', 'Express', 'JWT', 'Swagger'],
    category: 'Backend',
    github: 'https://github.com',
    demo: 'https://example.com',
    color: '#10b981',
  },
  {
    id: 5,
    title: 'Portfolio Website',
    description: 'This very portfolio — built with React and Vite with custom animations and a clean modern design.',
    tags: ['React', 'Vite', 'CSS3'],
    category: 'Frontend',
    github: 'https://github.com',
    demo: 'https://example.com',
    color: '#f59e0b',
  },
  {
    id: 6,
    title: 'Blog CMS',
    description: 'A headless CMS for a blog platform with markdown support, image uploads, and an SEO-friendly front end.',
    tags: ['Next.js', 'Sanity.io', 'Tailwind'],
    category: 'Full Stack',
    github: 'https://github.com',
    demo: 'https://example.com',
    color: '#ef4444',
  },
]

const categories = ['All', 'Full Stack', 'Frontend', 'Backend']

const Projects = () => {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active)

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <h2 className="section-title">My <span>Projects</span></h2>
        <p className="section-subtitle">Things I've built</p>
        <div className="project-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${active === cat ? 'active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="projects-grid">
          {filtered.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-preview" style={{ background: `linear-gradient(135deg, ${project.color}22, ${project.color}44)` }}>
                <div className="project-icon" style={{ color: project.color }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M17 8l4 4-4 4M7 8l-4 4 4 4M14 4l-4 16"/>
                  </svg>
                </div>
              </div>
              <div className="project-body">
                <span className="project-category">{project.category}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer" className="project-link">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>
                    Code
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer" className="project-link demo">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
