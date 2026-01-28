import { useState } from 'react';
import './Home.css';
import Service from './Service';
import Review from './Review';
import Solution from './Solution';
import Footer from './Footer';
import teacherImg from './teacher.jpg';

function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="home-container">
      {/* Decorative Background Elements */}
      <div className="bg-circle c1"></div>
      <div className="bg-circle c2"></div>
      <div className="bg-circle c3"></div>

      <header className="container">
        <nav className="navbar">
          <a href="/" className="logo">
            <div className="logo-icon"></div>
            Skillup<span>TechSolutions</span>
          </a>

          <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>

          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <li><a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a></li>
            <li><a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a></li>
            <li><a href="#review" onClick={() => setIsMenuOpen(false)}>Review</a></li>
            <li><a href="#solution" onClick={() => setIsMenuOpen(false)}>Solution</a></li>
            <li><a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
          </ul>
        </nav>
      </header>

      <section className="container hero" id="home">
        <div className="hero-content">
          <h1 className="hero-title">
            We create <br />
            <span className="highlight">solutions</span> for <br />
            your business
          </h1>
          <p className="hero-description">
            Our team keeps a keen eye on emerging trends and technologies to ensure your marketing campaigns remain cutting-edge.
          </p>
          <div className="hero-actions">
            <button className="get-started-btn">Get Started</button>
            <a href="#services" className="explore-more">
              <div className="explore-icon">
                {/* Simple Down Arrow SVG */}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
              Explore more
            </a>
          </div>
        </div>

        <div className="hero-image">
          {/* Placeholder for the 3D illustration from the design */}
          {/* In a real project, replace this src with your actual image path */}
          <img
            src={teacherImg}
            alt="teacher"
            style={{ borderRadius: '20px' }}
          />
        </div>
      </section>

      {/* Services Section */}
      <Service />

      {/* Review Section */}
      <div id="review">
        <Review />
      </div>

      {/* Solution Section */}
      <div id="solution">
        <Solution />
      </div>

      {/* Contact Section */}
      <div id="contact">
        <Footer />
      </div>
    </div>
  );
}

export default Home;
