import React from 'react';
import { portfolioData } from '../data';

const Hero = () => (
    <section className="hero">
        <div className="container">
            <h1>
                {portfolioData.name}
            </h1>
            <p className="title">
                {portfolioData.title}
            </p>
            <p className="subtitle">{portfolioData.subtitle}</p>
            <p className="profile">
                {portfolioData.profile}
            </p>
            <div className="cta-buttons">
                 <a href="#portfolio" className="cta-primary">
                    View My Work
                </a>
                <a href={portfolioData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="cta-secondary">
                    LinkedIn
                </a>
            </div>
        </div>
    </section>
);

export default Hero;