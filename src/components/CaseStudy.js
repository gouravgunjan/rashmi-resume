import React from 'react';
import { portfolioData } from '../data';

const CaseStudy = () => {
    const { project, title, images, problem, role, process, outcome } = portfolioData.caseStudy;
    
    return (
        <section id="portfolio" className="case-study">
            <div className="container">
                <div className="section-header">
                    <p className="project">{project} Case Study</p>
                    <h2>{title}</h2>
                </div>

                <div className="case-study-grid">
                    <div className="case-study-problem-role">
                         <div className="info-box">
                            <h3>The Problem</h3>
                            <p>{problem}</p>
                        </div>
                        <div className="info-box">
                            <h3>My Role</h3>
                            <p>{role}</p>
                        </div>
                    </div>

                    <div className="case-study-images">
                         <div className="image-grid">
                            {images.map((src, index) => (
                                <img 
                                    key={index} 
                                    src={src} 
                                    alt={`CAPEI Screenshot ${index + 1}`} 
                                    onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/400x400/FFF0E6/FF8C33?text=Image'; }}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                <div className="process-outcome">
                    <h3>Process & Outcome</h3>
                    <div className="process-grid">
                       {process.map((step, index) => (
                           <div key={step.title} className="process-step">
                               <div className="step-header">
                                   <div className="step-number">{index + 1}</div>
                                   <h4>{step.title}</h4>
                               </div>
                               <p>{step.description}</p>
                           </div>
                       ))}
                        <div className="outcome-box">
                            <div className="outcome-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                            </div>
                            <div>
                               <h4>The Outcome</h4>
                               <p>{outcome}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CaseStudy;