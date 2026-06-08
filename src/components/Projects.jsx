import React from 'react';
import './Projects.css';
import zyratalkImg from '../assets/zyratalk_mockup.png';
import dhcImg from '../assets/dhc_mockup.png';
import bhelImg from '../assets/bhel_mockup.png';
import mcmImg from '../assets/mcm_lms_mockup.png';
import marineImg from '../assets/marine_mockup.png';
import mnisImg from '../assets/mnis_mockup.png';
import insuranceImg from '../assets/insurance_mockup.png';
import hrmImg from '../assets/hrm_mockup.png';
import dhairyeImg from '../assets/dhairye_mockup.png';
import jankiImg from '../assets/janki_mockup.png';
import khannaImg from '../assets/khanna_mockup.png';
import agraImg from '../assets/agra_mockup.png';
import mitImg from '../assets/mit_mockup.png';

const Projects = () => {
  const projects = [
    {
      title: "Zyratalk",
      image: zyratalkImg,
      url: "https://www.zyratalk.com/",
      desc: "AI-based Customer Engagement and Automation Platform serving 500+ businesses.",
      details: [
        "Spearheaded an AI-driven chatbot assistant",
        "Automated customer queries and bookings",
        "Established scalable administrative dashboards"
      ],
      impact: "Boosted lead generation by 35% and achieved a 98% communication success rate.",
      tech: ["React", "AI", "REST APIs"]
    },
    {
      title: "Delhi High Court Mobile APIs",
      image: dhcImg,
      url: "https://delhihighcourt.nic.in/",
      desc: "Official mobile application APIs and infrastructure for Delhi High Court.",
      details: [
        "Assembled scalable REST APIs for the mobile app",
        "Drafted middleware for routing user authentication",
        "Managed secure legal data and case tracking"
      ],
      impact: "Delivered secure and highly scalable APIs for enterprise-level legal data management.",
      tech: ["PHP", "Laravel", "MySQL", "Security"]
    },
    {
      title: "BHEL Mobile APIs",
      image: bhelImg,
      url: "https://www.bhel.com/",
      desc: "Internal enterprise application APIs for Bharat Heavy Electricals Limited.",
      details: [
        "Assembled scalable REST APIs for core functionality",
        "Generated mobile APIs for internal tracking",
        "Implemented real-time mapping services"
      ],
      impact: "Streamlined internal tracking and real-time mapping for massive enterprise operations.",
      tech: ["PHP", "CodeIgniter", "GPS", "APIs"]
    },
    {
      title: "MCM College LMS",
      image: mcmImg,
      url: "https://www.mcm.ac.in/",
      desc: "Comprehensive Learning Management System for digital education.",
      details: [
        "Developed an LMS platform for digital learning",
        "Created assignment tracking and online lectures",
        "Implemented secure student and teacher dashboards"
      ],
      impact: "Modernized the digital learning experience for students and faculty.",
      tech: ["React", "PHP", "MySQL", "LMS"]
    },
    {
      title: "Laytime Calculator",
      image: marineImg,
      desc: "Marine industry automation tool for calculating shipping delays and costs.",
      details: [
        "Produced a digital platform automating calculations",
        "Embedded OCR solutions to extract shipping analytics",
        "Formulated algorithmic delay computations"
      ],
      impact: "Saved 20+ manual hours per week through automated laytime calculations and OCR (99% accuracy).",
      tech: ["React", "OCR", "Algorithms"]
    },
    {
      title: "MNIS Govmu",
      image: mnisImg,
      url: "https://government.mnis.govmu.org/",
      desc: "Mauritius national identity card portal and citizen management system.",
      details: [
        "Designed an enterprise citizen portal",
        "Linked end-to-end application tracking",
        "Enforced AES-256 data encryption"
      ],
      impact: "Securely processed over 10,000 national ID records with military-grade encryption.",
      tech: ["PHP", "Security", "AES-256", "Portal"]
    },
    {
      title: "Zoom Insurance Brokers",
      image: insuranceImg,
      url: "https://www.zoominsurancebrokers.com/",
      desc: "Hospital cash insurance platform for premium calculation and claims.",
      details: [
        "Formed an online ecosystem for insurance policies",
        "Devised calculation schemas for estimating premiums",
        "Incorporated payment gateway pathways"
      ],
      impact: "Successfully managed 50,000+ policies and handled $100K+ in monthly secure transactions.",
      tech: ["PHP", "Payments", "MySQL", "Finance"]
    },
    {
      title: "HR Management System",
      image: hrmImg,
      desc: "Platform consolidating internal enterprise management and HR operations.",
      details: [
        "Pioneered an adaptive HRM system",
        "Constructed modules for employee onboarding",
        "Integrated real-time biometric attendance tracking"
      ],
      impact: "Consolidated enterprise management for 500+ employees into a single unified platform.",
      tech: ["PHP", "Biometrics", "HRM", "Dashboards"]
    },
    {
      title: "Dhairye Lakshmi",
      image: dhairyeImg,
      url: "https://dhairyelakshmi.com/",
      desc: "Financial advisory and investment management platform.",
      details: [
        "Developed robust backend architecture using Laravel",
        "Created automated portfolio reporting modules",
        "Integrated secure financial data APIs"
      ],
      impact: "Streamlined financial operations and improved client portfolio tracking efficiency by 40%.",
      tech: ["PHP", "Laravel", "MySQL", "Finance"]
    },
    {
      title: "Janki Paper Mills",
      image: jankiImg,
      url: "https://www.jankipapermills.com/",
      desc: "Industrial web dashboard for paper manufacturing and production tracking.",
      details: [
        "Built a custom Laravel ERP for factory management",
        "Digitized inventory and daily production logs",
        "Designed role-based access for plant managers and staff"
      ],
      impact: "Replaced manual paper logs with a digital system, reducing inventory errors by 85%.",
      tech: ["PHP", "Laravel", "MySQL", "ERP"]
    },
    {
      title: "Khanna Sports",
      image: khannaImg,
      url: "https://khannasports.in/",
      desc: "E-commerce platform for a premier sports equipment retailer.",
      details: [
        "Engineered a scalable e-commerce backend in Laravel",
        "Integrated online payment gateways for seamless checkout",
        "Developed a dynamic product catalog and order management system"
      ],
      impact: "Boosted online sales and provided a seamless shopping experience for sports enthusiasts.",
      tech: ["PHP", "Laravel", "E-commerce", "Payments"]
    },
    {
      title: "Agra Seva",
      image: agraImg,
      url: "https://www.agraseva.com/",
      desc: "Community portal for NGO services, volunteering, and local support.",
      details: [
        "Constructed a community-driven platform using Laravel",
        "Implemented volunteer registration and event management modules",
        "Created administrative dashboards for NGO coordinators"
      ],
      impact: "Connected local volunteers with critical community service events, increasing participation by over 50%.",
      tech: ["PHP", "Laravel", "NGO", "Community"]
    },
    {
      title: "MIT Meerut",
      image: mitImg,
      url: "https://mitmeerut.ac.in/",
      desc: "Comprehensive educational portal and college management system.",
      details: [
        "Designed an interactive campus portal for students and faculty",
        "Integrated academic resources, admission forms, and event schedules",
        "Developed an intuitive content management architecture"
      ],
      impact: "Centralized campus information and improved digital engagement for thousands of students.",
      tech: ["PHP", "Laravel", "MySQL", "Education"]
    }
  ];

  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-floating-links">
                  {project.url && (
                    <a href={project.url} target="_blank" rel="noreferrer" className="floating-btn">
                      <i className="fas fa-external-link-alt"></i>
                    </a>
                  )}
                  {/* GitHub button placeholder if needed */}
                  {/* <a href="#" target="_blank" rel="noreferrer" className="floating-btn">
                    <i className="fab fa-github"></i>
                  </a> */}
                </div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                
                <h4 className="project-subtitle">KEY FEATURES</h4>
                <ul className="project-features">
                  {project.details.map((item, i) => (
                    <li key={i}>
                      <i className="fas fa-check-circle"></i> {item}
                    </li>
                  ))}
                </ul>

                <div className="project-impact">
                  <h5>IMPACT</h5>
                  <p>"{project.impact}"</p>
                </div>

                <div className="project-tech">
                  {project.tech.map((t, i) => (
                    <span key={i} className="tech-tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
