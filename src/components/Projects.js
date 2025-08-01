import React from 'react';
import '../Projects.css';

function Projects() {
  const projects = [
    {
      title: 'LinkedIn Clone',
      description: 'A fully functional LinkedIn clone built with React and Redux. Features include user authentication, post creation, real-time updates, and professional networking capabilities. Deployed on Firebase for seamless performance and scalability.',
      technologies: ['React', 'Redux', 'Firebase', 'CSS3', 'JavaScript', 'Authentication'],
      
      githubUrl: 'https://github.com/asnainyounas/linkedin-clone',
      featured: true
    },
    {
      title: 'Employee Management System',
      description: 'A comprehensive employee management application built with React. Features include employee registration, profile management, department organization, and data visualization with an intuitive interface for HR operations.',
      technologies: ['React', 'JavaScript', 'CSS3', 'Local Storage', 'Responsive Design'],
     
      githubUrl: 'https://github.com/asnainyounas/Employee-Management-Project',
      featured: true
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map(function(project, index) {
            return (
              <div key={index} className="project-card">
                <div className="project-image">
                  <span className="project-icon">💼</span>
                </div>
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech">
                    {project.technologies.map(function(tech, techIndex) {
                      return (
                        <span key={techIndex} className="tech-tag">
                          {tech}
                        </span>
                      );
                    })}
                  </div>
                  <div className="project-links">
                   
                    <a href={project.githubUrl} className="project-link">
                      📁 Source Code
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;