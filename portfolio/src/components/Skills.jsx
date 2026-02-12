import './Skills.css'

function Skills() {
    const skillCategories = [
        {
            title: "Languages",
            skills: ["C++", "Java", "JavaScript", "ReactJS", "AngularJS", "NodeJS", "ExpressJS"]
        },
        {
            title: "Tools & Platforms",
            skills: ["Node.js", "MySQL", "MongoDB", "Git", "VS Code"]
        },
        {
            title: "Core Strengths",
            skills: ["Problem-Solving", "Team Player", "Project Management", "Adaptability", "Quick Learner"]
        }
    ];

    return (
        <section id="skills" className="skills">
            <div className="glass-card">
                <h2 className="section-title">Skills & Expertise</h2>
                <div className="skills-grid">
                    {skillCategories.map((category, index) => (
                        <div key={index} className="skill-category">
                            <h3 className="category-title">{category.title}</h3>
                            <div className="skill-tags">
                                {category.skills.map((skill, idx) => (
                                    <span key={idx} className="skill-tag">{skill}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Skills
