import './Contact.css'

function Contact() {
    return (
        <section id="contact" className="contact">
            <div className="glass-card">
                <h2 className="section-title">Get In Touch</h2>
                <div className="contact-container">
                    <div className="contact-info-section">
                        <p className="contact-intro">Ready to start your next project? Let's connect!</p>
                        <div className="contact-details">
                            <div className="contact-item">
                                <span className="contact-icon">📧</span>
                                <div>
                                    <p className="contact-label">Email</p>
                                    <a href="mailto:pranjalpushpam@gmail.com" className="contact-link">pranjalpushpam@gmail.com</a>
                                </div>
                            </div>
                            <div className="contact-item">
                                <span className="contact-icon">📱</span>
                                <div>
                                    <p className="contact-label">Phone</p>
                                    <a href="tel:+918102019989" className="contact-link">+91 8102019989</a>
                                </div>
                            </div>
                            <div className="contact-item">
                                <span className="contact-icon">💼</span>
                                <div>
                                    <p className="contact-label">LinkedIn</p>
                                    <a href="https://www.linkedin.com/in/pranjalpushpam04" target="_blank" rel="noopener noreferrer" className="contact-link">linkedin.com/in/pranjalpushpam04</a>
                                </div>
                            </div>
                            <div className="contact-item">
                                <span className="contact-icon">💻</span>
                                <div>
                                    <p className="contact-label">GitHub</p>
                                    <a href="https://github.com/PranjalPushpam" target="_blank" rel="noopener noreferrer" className="contact-link">github.com/PranjalPushpam</a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <form className="contact-form">
                        <div className="form-group">
                            <input type="text" placeholder="Your Name" required />
                        </div>
                        <div className="form-group">
                            <input type="email" placeholder="Your Email" required />
                        </div>
                        <div className="form-group">
                            <textarea placeholder="Your Message" rows="5" required></textarea>
                        </div>
                        <button type="submit" className="submit-button">Send Message</button>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Contact
