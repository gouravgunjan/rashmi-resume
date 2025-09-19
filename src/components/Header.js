import React from 'react';
import { portfolioData } from '../data';

const Header = () => (
    <header className="header">
        <nav className="container">
            <a href="#" className="logo">
                RK.
            </a>
            <div className="nav-links">
                <a href="#portfolio">Portfolio</a>
                <a href="#timeline">Timeline</a>
                <a href={`mailto:${portfolioData.contact.email}`} className="contact-button">
                    Contact Me
                </a>
            </div>
        </nav>
    </header>
);

export default Header;