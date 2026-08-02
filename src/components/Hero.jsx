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
            Senior Full Stack Developer &bull; System Architect &bull; Problem Solver
          </h2>

          <p className="hero-desc">
            7+ years of experience engineering high-performance, scalable web applications. I specialize in end-to-end development using modern full-stack technologies including Laravel, Node.js, React, and Next.js. Passionate about crafting robust APIs, optimizing database architectures, and delivering seamless digital experiences.
          </p>

          <div className="hero-skills">
            <span className="skill-tag">PHP</span>
            <span className="skill-tag">Laravel</span>
            <span className="skill-tag">Next JS</span>
            <span className="skill-tag">Node JS</span>
            <span className="skill-tag">React</span>
            <span className="skill-tag">Express JS</span>
            <span className="skill-tag">MySQL</span>
          </div>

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
          </div>
        </div>

        <div className="hero-image-wrapper">
          <div className="profile-frame">
            <div className="profile-glow"></div>
            <div className="profile-img-container">
              <img src="/gautam_latest.jpeg" alt="Gautam Singh" className="profile-img" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
