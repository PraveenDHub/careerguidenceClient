import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        
        {/* Floating Call to Action Banner */}
        <div className="cta-banner">
          <h2 className="cta-text">Ready to get started?</h2>
          <button className="cta-btn">Contact Us</button>
        </div>

        {/* Main Footer Content */}
        <div className="footer-content">
          
          {/* Brand & Social Column */}
          <div className="footer-col brand-col">
            <a href="/" className="footer-logo">
              <div className="logo-icon-sm"></div>
              Brand<span>Buzz</span>
            </a>
            <div className="social-links">
              {/* Facebook Icon */}
              <a href="#fb" className="social-icon fb">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              {/* Instagram Icon */}
              <a href="#ig" className="social-icon ig">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              {/* Twitter Icon */}
              <a href="#tw" className="social-icon tw">
               <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
              </a>
            </div>
          </div>

          {/* Links Columns Group */}
          <div className="footer-links-group">
            <div className="footer-col">
              <h4 className="col-title">Company</h4>
              <ul className="footer-links">
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#careers">Careers</a></li>
                <li><a href="#team">Team</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="col-title">Designs</h4>
              <ul className="footer-links">
                <li><a href="#contests">Design contests</a></li>
                <li><a href="#projects">1-to-1 Projects</a></li>
                <li><a href="#finder">Find a designer</a></li>
                <li><a href="#inspiration">Discover inspiration</a></li>
                <li><a href="#pricing">Pricing</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="col-title">Resources</h4>
              <ul className="footer-links">
                <li><a href="#designer">Become a designer</a></li>
                <li><a href="#blog">Blog</a></li>
                <li><a href="#borders">Design without borders</a></li>
                <li><a href="#awards">99awards</a></li>
                <li><a href="#affiliates">Affiliates</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom / Copyright with Curve */}
      <div className="footer-bottom">
        <p className="copyright-text">All rights reserved 2023</p>
      </div>
    </footer>
  );
};

export default Footer;