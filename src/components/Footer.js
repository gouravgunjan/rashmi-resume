import React from 'react';
import { portfolioData } from '../data';

const Footer = () => (
    <footer className="footer">
        <div className="container">
            <h3>Ready to build something amazing?</h3>
            <p>Let's connect and create intuitive, user-centric experiences together.</p>
            <a href={`mailto:${portfolioData.contact.email}`} className="contact-button">
                Get In Touch
            </a>
            <div className="copyright">
                <p>&copy; {new Date().getFullYear()} Rashmi Kumari. All Rights Reserved.</p>
                <p>Designed & Built with React</p>
            </div>
        </div>
    </footer>
);

export default Footer;