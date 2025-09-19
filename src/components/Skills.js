import React from 'react';
import { portfolioData } from '../data';

const Skills = () => (
    <section className="skills">
        <div className="container">
            <div className="section-header">
                <h2>My Skillset</h2>
                <p>A blend of design thinking and technical expertise.</p>
            </div>
            <div className="skills-grid">
                {portfolioData.skills.map(skillCategory => (
                    <div key={skillCategory.title} className="skill-category">
                        <h3>{skillCategory.title}</h3>
                        <ul>
                            {skillCategory.items.map(item => (
                                <li key={item}>
                                    <svg className="skill-icon" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default Skills;