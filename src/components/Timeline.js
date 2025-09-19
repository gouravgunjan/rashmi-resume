import React from 'react';
import { portfolioData } from '../data';

const Timeline = () => (
    <section id="timeline" className="timeline">
        <div className="container">
            <div className="section-header">
                <h2>My Journey</h2>
                <p>From Code to User-Centric Design</p>
            </div>
            <div className="timeline-wrap">
                <div className="timeline-line"></div>
                {portfolioData.timeline.map((item, index) => (
                    <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                        <div className="timeline-icon">
                           {item.icon}
                        </div>
                        <div className="timeline-content">
                            <p className="timeline-date">{item.date}</p>
                            <h3 className="timeline-title">{item.title}</h3>
                            <p className="timeline-description">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default Timeline;