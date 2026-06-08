import React from 'react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      role: "Software Engineer",
      company: "Clavis Technologies Pvt. Ltd",
      date: "08/2024 - Present",
      location: "Noida, UP",
      desc: "Technology company specializing in logistics and shipment solutions",
      details: [
        "Created shipment tracking APIs, improving data retrieval speed by 25%.",
        "Configured microservices with RabbitMQ, increasing system uptime to 99.9%.",
        "Integrated multiple third-party courier logistics workflows seamlessly.",
        "Optimized database queries, reducing daily transaction processing time by 20%.",
        "Followed Agile and CI/CD practices, accelerating deployment cycles by 15%."
      ]
    },
    {
      role: "Software Engineer",
      company: "Maxtra Technologies Pvt. Ltd",
      date: "11/2022 - 02/2024",
      location: "Noida, UP",
      desc: "Software development company focused on providing web solutions for e-commerce",
      details: [
        "Engineered Laravel and CodeIgniter web apps for 10,000+ daily active users.",
        "Built RESTful endpoints for e-commerce, boosting sales conversions by 15%.",
        "Enhanced platform security and optimized code, cutting page load time by 30%.",
        "Maintained 100% on-time delivery metric in a fast-paced Agile environment."
      ]
    },
    {
      role: "Software Engineer",
      company: "Web Sof Solution Pvt. Ltd",
      date: "01/2021 - 10/2022",
      location: "Noida, UP",
      desc: "Web solutions provider focusing on application migration and system integration",
      details: [
        "Migrated legacy applications to modern frameworks, reducing technical debt by 40%.",
        "Connected 2 secure payment gateways, enabling fault-tolerant financial transactions.",
        "Delivered horizontally scalable solutions, handling a 50% increase in web traffic.",
        "Collaborated with a cross-functional team of 8 developers using Git version control."
      ]
    },
    {
      role: "Software Engineer",
      company: "Priwan Web Tech Pvt. Ltd",
      date: "09/2018 - 12/2020",
      location: "Noida, UP",
      desc: "IT firm building CMS and responsive UI platforms",
      details: [
        "Programmed dynamic CMS platforms in Core PHP, serving over 50+ diverse clients.",
        "Crafted responsive UIs using HTML5 and CSS3, achieving a 95% Google Lighthouse score.",
        "Launched analytics tracking systems, increasing user retention metrics by 10%."
      ]
    },
    {
      role: "Software Engineer",
      company: "Techinventive Pvt. Ltd",
      date: "03/2018 - 08/2018",
      location: "Noida, UP",
      desc: "Technology provider specializing in custom web solutions",
      details: [
        "Coded bespoke e-commerce solutions on Drupal for 5 major businesses.",
        "Structured database queries effectively, enhancing backend rendering performance by 25%.",
        "Ensured 100% steadfast and on-time project delivery across all enterprise client portfolios."
      ]
    }
  ];

  return (
    <section className="experience" id="experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content glass">
                <div className="timeline-header">
                  <h3>{exp.role}</h3>
                  <span className="timeline-date">{exp.date}</span>
                </div>
                <h4 className="company">{exp.company}</h4>
                <p className="desc">{exp.desc}</p>
                <ul className="details-list">
                  {exp.details.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
