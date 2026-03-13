import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Shield, Users, ArrowRight } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Navigation */}
      <nav className="home-nav glass-panel">
        <div className="nav-logo">
          <div className="logo-icon">E</div>
          <span className="logo-text">Electrion</span>
        </div>
        <div className="nav-links">
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <Link to="/login" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
            Admin Portal
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero-section">
        <div className="hero-content animate-fade-in">
          <div className="badge-pill">⚡ Excellence in Electrical Solutions</div>
          <h1 className="hero-title">Empowering Your Projects with Precision & Safety</h1>
          <p className="hero-subtitle">
            Electrion is a premier electrical contractor providing top-tier manpower, project management, and execution for industrial and commercial sectors.
          </p>
          <div className="hero-buttons">
            <a href="#about" className="btn btn-primary">
              Explore Services <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Us
            </a>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="section-header">
          <h2>Why Choose Electrion?</h2>
          <p>We combine deep industry expertise with modern technology to deliver exceptional results.</p>
        </div>
        
        <div className="features-grid">
          <div className="feature-card glass-panel">
            <div className="feature-icon primary">
              <Zap size={28} />
            </div>
            <h3>Expert Electricians</h3>
            <p>Our workforce consists of highly trained and certified professionals capable of handling complex electrical challenges.</p>
          </div>
          
          <div className="feature-card glass-panel">
            <div className="feature-icon secondary">
              <Shield size={28} />
            </div>
            <h3>Uncompromising Safety</h3>
            <p>Safety is our top priority. We adhere to strict industry standards to ensure zero incidents on all our job sites.</p>
          </div>
          
          <div className="feature-card glass-panel">
            <div className="feature-icon warning">
              <Users size={28} />
            </div>
            <h3>Transparent Management</h3>
            <p>Our proprietary management system ensures complete transparency in project tracking, attendance, and billing between our workers and clients.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="home-footer glass-panel">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo-icon" style={{ marginBottom: '1rem' }}>E</div>
            <h2>Electrion</h2>
            <p>Your trusted electrical partner.</p>
          </div>
          <div className="footer-contact">
            <h3>Contact Info</h3>
            <p>📍 123 Tech Park, Innovation City</p>
            <p>📞 +91 98765 43210</p>
            <p>✉️ contact@electrion.com</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Electrion Management Systems. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
