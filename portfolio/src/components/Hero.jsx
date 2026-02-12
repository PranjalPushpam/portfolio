import './Hero.css'
import StickyPhoto from './StickyPhoto'

import resume from '../assets/Pranjal_cv.pdf'

function Hero() {
    return (
        <section id="hero" className="hero">
            <div className="glass-card hero-card">
                <div className="hero-content">
                    <span className="hero-subtitle">Hello, I'm</span>
                    <h1>Pranjal Pushpam</h1>
                    <p>Passionate Computer Science student crafting scalable web applications and interactive digital experiences.</p>
                    <div className="hero-cta">
                        <a href="#projects" className="cta-button primary">View My Work</a>
                        <a href={resume} className="cta-button secondary" target="_blank" rel="noopener noreferrer">Open Resume</a>
                    </div>
                </div>
                <div className="hero-image-container">
                    <StickyPhoto />
                </div>
            </div>
        </section>
    )
}

export default Hero
