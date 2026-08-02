import React from 'react';
import './Projects.css';
import dhcImg from '../assets/dhc_screenshot.jpg';
import bhelImg from '../assets/bhel_screenshot.jpg';
import mcmImg from '../assets/mcm_lms_mockup.png';
import marineImg from '../assets/marine_mockup.png';
import mnisImg from '../assets/mnis_screenshot.jpg';
import insuranceImg from '../assets/insurance_screenshot.jpg';
import hrmImg from '../assets/hrm_mockup.png';
import jankiImg from '../assets/janki_screenshot.jpg';
import mitImg from '../assets/mit_screenshot.jpg';

import zyratalkImg from '../assets/zyratalk_screenshot.jpg';
import khannaImg from '../assets/khanna_screenshot.jpg';
import dhairyeImg from '../assets/dhairye_screenshot.jpg';
import dietmeerutImg from '../assets/dietmeerut_screenshot.jpg';
import interveneImg from '../assets/intervene_screenshot.jpg';
import westoverImg from '../assets/westover_screenshot.jpg';
import schoonersImg from '../assets/schooners_screenshot.jpg';
import waysideImg from '../assets/wayside_screenshot.jpg';
import shearwaterImg from '../assets/shearwater_screenshot.jpg';
import lookingglassImg from '../assets/lookingglass_screenshot.jpg';
import pelicanImg from '../assets/pelican_screenshot.jpg';
import lakeshoreImg from '../assets/lakeshore_screenshot.jpg';
import quickreviewerImg from '../assets/quickreviewer_screenshot.jpg';
import l3harrisImg from '../assets/l3harris_screenshot.jpg';
import clavisIdpImg from '../assets/clavis_idp_screenshot.jpg';
import zoomHospitalImg from '../assets/zoom_hospital_screenshot.jpg';

const Projects = () => {
  const projects = [
    // --- Top Highlighted Projects ---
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
      tech: ["React", "Node.js", "Laravel", "MySQL", "PostgreSQL"]
    },
    {
      title: "QuickReviewer",
      image: quickreviewerImg,
      url: "https://www.quickreviewer.com/",
      desc: "Creative review and approval platform for marketing teams and agencies.",
      details: [
        "Engineered scalable backend architecture using Node.js",
        "Integrated seamless communication with Next.js/Angular frontends",
        "Managed real-time collaboration and feedback features"
      ],
      impact: "Accelerated creative review workflows by 60% for major marketing agencies.",
      tech: ["Node.js", "Next.js", "Angular", "Backend APIs"]
    },
    {
      title: "Laytime Calculator",
      image: marineImg,
      desc: "Marine industry automation tool for calculating shipping delays and costs.",
      details: [
        "Produced a digital platform automating calculations",
        "Embedded AI-powered OCR solutions to extract shipping analytics",
        "Formulated algorithmic delay computations"
      ],
      impact: "Saved 20+ manual hours per week through automated laytime calculations and OCR (99% accuracy).",
      tech: ["React", "AI", "OCR", "Algorithms"]
    },
    {
      title: "L3Harris Technologies",
      image: l3harrisImg,
      url: "https://www.l3harris.com/",
      desc: "Enterprise solutions and aerospace/defense technology platform.",
      details: [
        "Integrated AI-driven analytics for mission-critical data processing",
        "Developed secure and scalable defense technology infrastructure",
        "Optimized large-scale enterprise system performance"
      ],
      impact: "Delivered highly secure, AI-powered insights for critical defense applications.",
      tech: ["AI", "Enterprise Architecture", "Security", "React"]
    },
    {
      title: "Zoom Insurance Brokers",
      image: insuranceImg,
      url: "https://www.zoominsurancebrokers.com/",
      desc: "Corporate portal and primary platform for Zoom Insurance Brokers.",
      details: [
        "Formed an online ecosystem for insurance policies",
        "Devised calculation schemas for estimating premiums",
        "Incorporated payment gateway pathways"
      ],
      impact: "Successfully managed 50,000+ policies and handled $100K+ in monthly secure transactions.",
      tech: ["PHP", "Payments", "MySQL", "Finance"]
    },
    {
      title: "Clavis IDP Platform",
      image: clavisIdpImg,
      url: "https://idp.clavistechnologies.com/#/auth/login",
      desc: "Intelligent Document Processing (IDP) platform for automated data extraction.",
      details: [
        "Engineered AI-driven document parsing",
        "Developed secure authentication and user roles",
        "Implemented OCR capabilities for structured data"
      ],
      impact: "Reduced manual data entry time by 80% with high-accuracy automated document processing.",
      tech: ["React", "OCR", "Node.js"]
    },
    {
      title: "Zoom Hospital Cash",
      image: zoomHospitalImg,
      url: "https://hospitalcash.zoominsurancebrokers.com",
      desc: "Hospital cash insurance specialized platform for premium calculations.",
      details: [
        "Engineered a dedicated hospital cash claims portal",
        "Integrated dynamic pricing and premium engines",
        "Deployed secure and automated policy generation"
      ],
      impact: "Streamlined the hospital cash claim process and increased policy conversions by 25%.",
      tech: ["PHP", "FinTech", "APIs", "MySQL"]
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
    // --- Top Highlighted Projects ---
    // --- Clavis Technologies Pvt. Ltd ---

    // --- Maxtra Technologies Pvt. Ltd ---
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

    // --- Web Sof Solution Pvt. Ltd ---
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
      title: "Diet Meerut",
      image: dietmeerutImg,
      url: "https://dietmeerut.com/",
      desc: "Educational institution portal for District Institute of Education and Training.",
      details: [
        "Architected a centralized information hub for educators",
        "Implemented secure notice boards and circular distribution",
        "Developed student and faculty directories"
      ],
      impact: "Centralized educational resources and improved communication across the district.",
      tech: ["Education", "PHP", "Portal"]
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

    // --- Priwan Web Tech Pvt. Ltd ---
    {
      title: "Westover Inns",
      image: westoverImg,
      url: "https://www.westoverinns.com/",
      desc: "Premium hospitality platform for boutique inns and resort bookings.",
      details: [
        "Engineered a seamless online booking experience",
        "Integrated secure payment gateways for reservations",
        "Designed a visually appealing responsive UI"
      ],
      impact: "Increased direct online bookings and enhanced guest digital experience.",
      tech: ["Hospitality", "Booking", "Web Design"]
    },
    {
      title: "Schooner's Cove Inn",
      image: schoonersImg,
      url: "https://www.schoonerscove.com/",
      desc: "Oceanfront hotel booking and management portal.",
      details: [
        "Built dynamic room availability calendars",
        "Optimized mobile booking flow",
        "Integrated property management systems"
      ],
      impact: "Boosted occupancy rates through a modernized reservation system.",
      tech: ["Hospitality", "UI/UX", "API"]
    },
    {
      title: "The Wayside Inn",
      image: waysideImg,
      url: "https://www.thewayside-inn.com/",
      desc: "Historic inn reservation platform with rich visual storytelling.",
      details: [
        "Developed custom booking engines",
        "Implemented SEO-optimized content architecture",
        "Created an interactive local attractions guide"
      ],
      impact: "Enhanced brand presence and streamlined guest check-in processes.",
      tech: ["Web Design", "SEO", "Hospitality"]
    },
    {
      title: "Shearwater Inn",
      image: shearwaterImg,
      url: "https://www.shearwaterinn.com/",
      desc: "Coastal hotel website with integrated booking and virtual tours.",
      details: [
        "Designed responsive, image-rich interfaces",
        "Integrated dynamic pricing modules",
        "Optimized page load speeds for high-res media"
      ],
      impact: "Improved mobile user engagement and conversion rates by 25%.",
      tech: ["Performance", "Booking", "React"]
    },
    {
      title: "Looking Glass Inn",
      image: lookingglassImg,
      url: "https://www.lookingglassinn.com/",
      desc: "Boutique hotel platform focusing on guest experience and direct sales.",
      details: [
        "Constructed a secure reservation portal",
        "Integrated multi-channel booking synchronization",
        "Developed a custom content management system"
      ],
      impact: "Reduced dependency on third-party booking sites, increasing profit margins.",
      tech: ["CMS", "Hospitality", "Web"]
    },
    {
      title: "Pelican Shores Inn",
      image: pelicanImg,
      url: "https://www.pelicanshores.com/",
      desc: "Beachfront property management and direct booking website.",
      details: [
        "Implemented real-time inventory management",
        "Designed intuitive user navigation",
        "Integrated automated email confirmation systems"
      ],
      impact: "Streamlined operational workflows for front-desk staff.",
      tech: ["Automation", "Web Design", "API"]
    },
    {
      title: "The Lake Shore Inn",
      image: lakeshoreImg,
      url: "https://www.thelakeshoreinn.com/",
      desc: "Lakeside retreat platform featuring interactive maps and booking.",
      details: [
        "Developed interactive regional maps",
        "Integrated seamless payment processing",
        "Created a dynamic photo gallery system"
      ],
      impact: "Elevated the property's digital footprint and tourist engagement.",
      tech: ["Maps API", "Payments", "Hospitality"]
    },

    // --- Techinventive Pvt. Ltd (SR Infosystem) ---
    {
      title: "Intervene K-12",
      image: interveneImg,
      url: "https://intervenek12.com/",
      desc: "Comprehensive educational platform for student intervention and assessment.",
      details: [
        "Developed scalable platform architecture",
        "Implemented real-time student assessment tracking",
        "Integrated detailed educational reporting dashboards"
      ],
      impact: "Streamlined K-12 educational assessments and improved student intervention strategies.",
      tech: ["React", "EdTech", "Analytics"]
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
