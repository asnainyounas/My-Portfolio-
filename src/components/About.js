import React from 'react';
import './About.css';

function About() {
  const skills = [
    'JavaScript (ES6+)',
    'React',
    'Redux',
    'HTML5',
    'CSS3',
    'Firebase',
    'Git',
    'Responsive Design'
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p className="about-paragraph">
              Hello! I'm Asnain, a passionate frontend developer based in Pakistan. 
              My journey into web development started with curiosity and has grown into 
              a deep love for creating beautiful, functional web applications.
            </p>
            <p className="about-paragraph">
              As a self-learner, I've dedicated countless hours to mastering modern web 
              technologies. I specialize in React and Redux for building dynamic user 
              interfaces, and I'm always eager to learn new technologies and best practices.
            </p>
            <p className="about-paragraph">
              I believe in writing clean, maintainable code and creating user experiences 
              that are both beautiful and functional. My goal is to contribute to meaningful 
              projects and continue growing as a developer.
            </p>
            <p className="skills-intro">Here are some technologies I work with:</p>
            
            <div className="skills-list">
              {skills.map(function(skill, index) {
                return (
                  <div key={index} className="skill-item">
                    ▹ {skill}
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="about-image">
            <div className="image-placeholder">
              <span className="developer-icon">👨‍💻</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;