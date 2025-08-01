import React from 'react';
import '../Skills.css';

function Skills() {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: ['React', 'Redux', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design']
    },
 
    {
      title: 'Tools & Workflow',
      skills: ['Git', 'VS Code', 'Chrome DevTools', 'npm/yarn', 'Webpack']
    },
    {
      title: 'Soft Skills',
      skills: ['Self-Learning', 'Problem Solving', 'Team Collaboration', 'Project Management']
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Skills & Technologies</h2>
        <div className="skills-grid">
          {skillCategories.map(function(category, index) {
            return (
              <div key={index} className="skill-category">
                <h3 className="category-title">{category.title}</h3>
                <div className="category-skills">
                  {category.skills.map(function(skill, skillIndex) {
                    return (
                      <span key={skillIndex} className="skill-tag">
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;