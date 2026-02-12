import './Projects.css'

import { useState, useEffect } from 'react'
import './Projects.css'
import eventhubImg from '../assets/eventhub.png'
import ecoImg from '../assets/eco.png'
import surpriseImg from '../assets/surprise.png'

function Projects() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const projects = [
        {
            title: "Online Event RSVP Website",
            desc: "RSVP system with automated confirmation and reminder emails.",
            tech: ["React", "Node.js", "Express", "Nodemailer", "TailwindCSS"],
            githubLink: "https://github.com/PranjalPushpam/Eventhub",
            image: eventhubImg
        },
        {
            title: "Awareness & Eco-Marketplace",
            desc: "Eco-awareness website with marketplace for sustainable products.",
            tech: ["HTML", "Tailwind CSS", "JavaScript", "PHP", "MySQL"],
            githubLink: "https://github.com/PranjalPushpam/ecoplastic-",
            image: ecoImg
        },
        {
            title: "Birthday Surprise Website",
            desc: "Smooth inner-content rendering without page refresh.",
            tech: ["HTML", "CSS", "JavaScript"],
            githubLink: "https://pranjalpushpam04.github.io/birthdaysurprise/",
            image: surpriseImg
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
        }, 3000);

        return () => clearInterval(interval);
    }, [projects.length]);

    const currentProject = projects[currentIndex];
    return (
        <section id="projects" className="projects">
            <div className="glass-card">
                <h2 className="section-title">My Projects</h2>
                <div className="project-slide-container">
                    <div className="carousel-window">
                        <div
                            className="carousel-track"
                            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                        >
                            {projects.map((project, index) => (
                                <div key={index} className="project-slide" style={{ minWidth: "100%" }}>
                                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="project-slide-link">
                                        <div className="project-slide-content">
                                            <div className="project-image">
                                                <img src={project.image} alt={project.title} />
                                            </div>
                                            <div className="project-info">
                                                <h3>{project.title}</h3>
                                                <p>{project.desc}</p>
                                                <div className="tech-stack">
                                                    {project.tech.map((tech, idx) => (
                                                        <span key={idx} className="tech-badge">{tech}</span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="slide-indicators">
                        {projects.map((_, index) => (
                            <span
                                key={index}
                                className={`indicator ${index === currentIndex ? 'active' : ''}`}
                                onClick={() => setCurrentIndex(index)}
                            ></span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Projects
