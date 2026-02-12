import './Education.css'

function Education() {
    const timeline = [
        {
            degree: "B.Tech in Computer Science",
            institution: "Lovely Professional University",
            period: "2023 – Present",
            details: "CGPA: 7.15"
        },
        {
            degree: "Intermediate (12th)",
            institution: "High School",
            period: "Completed",
            details: "Percentage: 90.6%"
        },
        {
            degree: "Matriculation (10th)",
            institution: "High School",
            period: "Completed",
            details: "Percentage: 95%"
        }
    ];

    return (
        <section id="education" className="education">
            <div className="glass-card">
                <h2 className="section-title">Education</h2>
                <div className="timeline">
                    {timeline.map((item, index) => (
                        <div key={index} className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <h3>{item.degree}</h3>
                                <p className="institution">{item.institution}</p>
                                <p className="period">{item.period}</p>
                                <p className="details">{item.details}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Education
