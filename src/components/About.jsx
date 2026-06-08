import React from 'react';
import './About.css';

const About = () => {
  const skills = [
    { category: "Languages", items: ["JavaScript", "PHP", "C", "HTML", "CSS"] },
    { category: "Technologies", items: ["React.js", "Laravel", "CodeIgniter", "WordPress", "Drupal", "MySQL", "PostgreSQL", "Tailwind CSS", "Redis"] },
    { category: "AI Tools", items: ["Cursor AI", "ChatGPT", "Gemini", "Antigravity", "Claude"] },
    { category: "Concepts", items: ["MVC", "REST API", "OOP", "Microservices", "JWT Auth", "CI/CD"] },
    { category: "DevOps & Cloud", items: ["Git", "Docker", "Jenkins", "AWS Lambda", "AWS S3"] }
  ];

  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text glass">
            <h3>Get to know me!</h3>
            <p>
              I'm a <strong>Senior Software Engineer</strong> with over 7 years of experience in building scalable web applications and designing robust microservices. I specialize in both backend and frontend development, seamlessly integrating complex logic with responsive, modern UIs.
            </p>
            <p>
              Throughout my career, I've successfully improved database queries to reduce processing times, automated deployments using AWS and CI/CD pipelines, and led the migration of legacy systems to modern frameworks. I thrive in Agile environments and am passionate about exploring new AI tools and cloud integrations to optimize performance.
            </p>
            <p>
              When I'm not coding, I enjoy staying up-to-date with the latest tech trends and continuous learning.
            </p>
          </div>

          <div className="about-skills">
            <h3>My Skills</h3>
            <div className="skills-grid">
              {skills.map((skillSet, index) => (
                <div key={index} className="skill-category">
                  <h4>{skillSet.category}</h4>
                  <div className="skill-tags">
                    {skillSet.items.map((skill, i) => (
                      <span key={i} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
