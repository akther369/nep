import React from 'react';

const About = () => {
    return (
        <section id="about" className="section">
            <div className="container">
                <h2 className="section-heading">ABOUT ME</h2>
                <div className="about-grid">
                    <div>{/* Empty column for layout on desktop, or maybe an image later */}</div>
                    <div className="about-content">
                        <p className="about-text">
                            I am a <strong>Digital Marketing Specialist</strong> based in AlKhobar, KSA, with a passion for connecting brands with their audience through data-driven strategies and creative storytelling.
                        </p>
                        <p className="about-text">
                            With a background in Computer Applications and certifications in Google Ads, HubSpot, and SEMrush, I specialize in SEO, SEM, and Social Media Marketing. I believe in marketing that feels human, authentic, and impactful.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
