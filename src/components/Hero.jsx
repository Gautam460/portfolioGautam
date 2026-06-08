import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="container hero-content">
        
        <div className="hero-text">
          <span className="hero-subtitle">SENIOR SOFTWARE ENGINEER</span>
          <h1 className="hero-title">Gautam Singh</h1>
          <h2 className="hero-roles">
            Backend Developer &bull; React.js Developer &bull; Database Architect
          </h2>
          
          <p className="hero-desc">
            7+ Years of Experience Building Scalable Web Applications and Microservices. I specialize in PHP (Laravel, CodeIgniter), React.js, Database Optimization, CI/CD, and delivering robust solutions in Agile environments.
          </p>
          
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <i className="fas fa-rocket"></i> View Projects
            </a>
            <a href="/Gautam_Singh_Resume.pdf" target="_blank" className="btn btn-outline" rel="noreferrer">
              <i className="fas fa-download"></i> Download Resume
            </a>
            <a href="https://linkedin.com/in/gautam-singh-03b043130" target="_blank" className="btn btn-outline" rel="noreferrer">
              <i className="fab fa-linkedin"></i> LinkedIn
            </a>
          </div>
          
          <div className="hero-stats">
            <div className="stat-item">
              <h3>7+</h3>
              <p>YEARS EXPERIENCE</p>
            </div>
            <div className="stat-item">
              <h3>30+</h3>
              <p>PROJECTS DELIVERED</p>
            </div>
            <div className="stat-item">
              <h3>50+</h3>
              <p>CLIENTS SERVED</p>
            </div>
            <div className="stat-item platforms">
              <h3>PHP | React</h3>
              <p>PLATFORMS</p>
            </div>
          </div>
        </div>
        
        <div className="hero-image-wrapper">
          {/* We use a placeholder image masked with a blob shape */}
          <div className="blob-mask">
            <img src="/gautam_latest.jpeg" alt="Gautam Singh" style={{ objectPosition: 'center 20%' }} />
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;
