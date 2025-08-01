import React from 'react';
import './Contact.css';

function Contact() {
  const contactInfo = [
    {
      icon: '📧',
      label: 'Email',
      value: 'asnainkhan772@gmail.com'
    },
    {
      icon: '📱',
      label: 'Phone',
      value: '03439852499'
    },
    {
      icon: '📍',
      label: 'Location',
      value: 'Peshawar, Pakistan'
    }
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="contact-subtitle">
          I'm currently looking for new opportunities and exciting projects. 
          Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        
        <div className="contact-info">
          {contactInfo.map(function(item, index) {
            return (
              <div key={index} className="contact-item">
                <div className="contact-icon">{item.icon}</div>
                <h4 className="contact-label">{item.label}</h4>
                <p className="contact-text">{item.value}</p>
              </div>
            );
          })}
        </div>

        <div className="social-links">
          <a href="https://github.com/asnainyounas?tab=repositories" className="social-link">
            🔗 GitHub
          </a>
          <a href="https://www.linkedin.com/in/asnain-khan-388b8a328/" className="social-link">
            💼 LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;