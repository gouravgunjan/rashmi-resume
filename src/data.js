import React from 'react';
import { BriefcaseIcon, GraduationCapIcon } from './components/Icons';

export const portfolioData = {
    name: "Rashmi Kumari",
    title: "UX Designer & Researcher",
    subtitle: "(Ex-Software Engineer)",
    profile: "A detail-oriented UX Designer with a unique background as a Software Engineer. I bridge the gap between design and development, leveraging 1.5 years of front-end experience to create intuitive, feasible, and user-centric digital experiences. My passion is owning the end-to-end design process, from user research and journey mapping to creating pixel-perfect, functional interfaces.",
    contact: {
        email: "rashmikr265254@gmail.com",
        linkedin: "https://www.linkedin.com/in/rashmi-kumari-9aabb5168/",
    },
    skills: [
        { title: "UX Methodologies", items: ["User-Centered Design", "Design Thinking", "Agile/Scrum", "Lean UX", "Heuristic Evaluation"] },
        { title: "Core UX Skills", items: ["User Research & Analysis", "Wireframing & Prototyping", "User Journey Mapping", "Information Architecture", "Interaction Design", "Usability Testing"] },
        { title: "Design & Prototyping", items: ["Figma (Advanced)", "Sketch", "Adobe XD", "Component Libraries", "Design Systems"] },
        { title: "Technical Proficiencies", items: ["HTML5 & CSS3", "JavaScript & TypeScript", "Angular 8+", "React", "SQL", "JIRA"] }
    ],
    timeline: [
        {
            icon: <BriefcaseIcon />,
            date: "Feb 2023 – Present",
            title: "Career Transition & Professional Development",
            description: "Deepening my expertise in UX Design through intensive self-study, mastering design tools like Figma, and formalizing my understanding of design thinking and user research methodologies."
        },
        {
            icon: <BriefcaseIcon />,
            date: "July 2021 – Jan 2023",
            title: "UX Engineer @ Vitrana",
            description: "Transitioned from a Software Engineer to a UX-focused role. Drove the design and front-end development of the CAPEI platform's 'Captivant' module, translating complex requirements into a user-friendly interface."
        },
        {
            icon: <BriefcaseIcon />,
            date: "Jan 2021 – Jun 2021",
            title: "Software Intern @ Yaana Logistics",
            description: "Designed and developed a user-friendly vehicle master form using Angular, simplifying data entry for logistics managers and improving efficiency by over 20%."
        },
        {
            icon: <GraduationCapIcon />,
            date: "2015 - 2019",
            title: "B.Tech in Computer Science & Engineering",
            description: "Siliguri Institute of Technology (MAKAUT), West Bengal"
        },
    ],
    caseStudy: {
        project: "CAPEI Platform",
        title: "Simplifying Complex Pharmacovigilance Data Intake",
        company: "Vitrana",
        images: [
            "https://www.vitrana.com/wp-content/uploads/2023/12/Group-1000004561-1.png",
            "https://www.vitrana.com/wp-content/uploads/2023/12/Group-1000004563-1.png",
            "https://media.licdn.com/dms/image/D4D22AQG7I-v127V8fQ/feedshare-shrink_800/0/1691560249491?e=1729123200&v=beta&t=M8-9g0v0Nq_m6O3w_j0l1rZ7rU_d1g1n8W5bC9sX3Yc",
        ],
        problem: "Pharmacovigilance specialists faced a cumbersome, error-prone manual process for intaking medical 'adverse event' cases. This created high cognitive load and diverted focus from critical patient safety analysis.",
        role: "As the lead UX Engineer for the 'Captivant' intake module, I was tasked with designing an intuitive and efficient user experience.",
        process: [
            { title: "Discovery", description: "Collaborated with subject matter experts to understand complex user workflows and pain points." },
            { title: "Ideation", description: "Mapped user journeys and designed low-fidelity wireframes and high-fidelity interactive prototypes in Figma." },
            { title: "Iteration", description: "Continuously refined designs based on weekly stakeholder feedback to meet user needs and stringent regulatory requirements." },
            { title: "Implementation", description: "Developed the final responsive and accessible interface using Angular, ensuring a seamless handoff from design to development." }
        ],
        outcome: "The redesigned, automated interface significantly reduced case processing time. It provided a guided, step-by-step UI that minimized errors and redirected specialist expertise toward high-value analysis, becoming a key selling point for the CAPEI platform."
    }
};