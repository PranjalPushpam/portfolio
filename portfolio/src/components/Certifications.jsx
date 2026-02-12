import { useState, useEffect } from 'react'
import './Certifications.css'
import cloudImg from '../assets/cloudcomputing.jpeg'
import bitsImg from '../assets/bits and bytes.png'
import webdevImg from '../assets/webdevelopment.png'

function Certifications() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const certs = [
        {
            name: "Cloud Computing",
            provider: "NPTEL",
            image: cloudImg
        },
        {
            name: "Bits and Bytes",
            provider: "Coursera",
            image: null
        },
        {
            name: "Web Development",
            provider: "FreeCodeCamp",
            image: webdevImg
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % certs.length);
        }, 3000);

        return () => clearInterval(interval);
    }, [certs.length]);

    return (
        <section id="certifications" className="certifications">
            <div className="glass-card">
                <h2 className="section-title">Certifications</h2>
                <div className="cert-slide-container">
                    <div className="carousel-window">
                        <div
                            className="carousel-track"
                            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                        >
                            {certs.map((cert, index) => (
                                <div key={index} className="cert-slide" style={{ minWidth: "100%" }}>
                                    <div className="cert-slide-content">
                                        <div className="cert-image">
                                            <img src={cert.image} alt={cert.name} />
                                        </div>
                                        <div className="cert-info">
                                            <div className="cert-icon">🏆</div>
                                            <h3>{cert.name}</h3>
                                            <p className="cert-provider">{cert.provider}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="slide-indicators">
                        {certs.map((_, index) => (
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

export default Certifications
