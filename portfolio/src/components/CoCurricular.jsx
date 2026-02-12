import './CoCurricular.css'

function CoCurricular() {
    return (
        <section id="co-curricular" className="co-curricular">
            <div className="glass-card">
                <h2 className="section-title">Co-Curricular Activities</h2>
                <div className="co-curricular-content">
                    <div className="activity-item">
                        <div className="activity-header">
                            <h3>InnovXus Student Club</h3>
                            <span className="activity-role">Leadership Role</span>
                        </div>
                        <ul className="activity-details">
                            <li>Led tech teams and managed event execution</li>
                            <li>Coordinated technical workflow for club activities</li>
                            <li>Mentored junior members in web development</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CoCurricular
