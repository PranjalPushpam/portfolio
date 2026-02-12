import './About.css'

function About() {
    return (
        <section id="about" className="about">
            <div className="glass-card">
                <h2 className="section-title">About Me</h2>
                <p>
                    I am a 3rd year B.Tech Computer Science student at <strong>Lovely Professional University</strong> with a strong interest in full stack development and problem solving. I enjoy building visually appealing, scalable web applications and continuously learning modern technologies.
                </p>
                <div className="about-stats">
                    <div className="stat-item">
                        <span className="stat-label">CGPA</span>
                        <span className="stat-value">7.15</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-label">University</span>
                        <span className="stat-value">LPU</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-label">Year</span>
                        <span className="stat-value">3rd Year</span>
                    </div>
                </div>
                <div className="about-highlights">
                    <span className="highlight-badge">Problem-Solving</span>
                    <span className="highlight-badge">Team Player</span>
                    <span className="highlight-badge">Adaptability</span>
                </div>
            </div>
        </section>
    )
}

export default About
