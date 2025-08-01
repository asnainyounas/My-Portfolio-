import React from 'react';
import '../Hero.css';

function Hero() {
  function scrollToProjects() {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="greeting">Hi, my name is</p>
        <h1 className="hero-name">Asnain Younas</h1>
        <h2 className="hero-title">Frontend Developer</h2>
        <p className="hero-description">
          I'm a passionate self-taught frontend developer specializing in React and modern web technologies. 
          I build exceptional digital experiences with clean, efficient code and user-focused design.
        </p>
        <button className="cta-button" onClick={scrollToProjects}>
          Check out my work
        </button>
      </div>
      <div className="hero-bg-animation"></div>
    </section>
  );
}

export default Hero;