import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        
        <div className="contact-content">
          <div className="contact-info glass">
            <h3>Let's Connect</h3>
            <p>I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!</p>
            
            <div className="contact-details">
              <div className="contact-item">
                <i className="fas fa-envelope"></i>
                <a href="mailto:gautamsingh186939@gmail.com">gautamsingh186939@gmail.com</a>
              </div>
              <div className="contact-item">
                <i className="fas fa-phone-alt"></i>
                <a href="tel:+919634543853">+91-9634543853</a>
              </div>
              <div className="contact-item">
                <i className="fas fa-map-marker-alt"></i>
                <span>Sector 63, Noida, Uttar Pradesh</span>
              </div>
            </div>

            <div className="social-links-large">
              <a href="https://linkedin.com/in/gautam-singh-03b043130" target="_blank" rel="noreferrer">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="mailto:gautamsingh186939@gmail.com">
                <i className="fas fa-envelope"></i>
              </a>
            </div>
          </div>
          
          <form className="contact-form glass" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" placeholder="Your Name" />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="Your Email" />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" placeholder="Your Message"></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-100">Send Message</button>
          </form>
        </div>
      </div>
      
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Gautam Singh. Built with React & Vite.</p>
      </footer>
    </section>
  );
};

export default Contact;
