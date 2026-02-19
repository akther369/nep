import React from 'react';
import RocketAnimation from './RocketAnimation';

const Hero = () => {
    return (
        <section id="hero" className="hero-section" style={{ position: 'relative', overflow: 'hidden' }}>
            <div className="hero-content">
                <h1 className="hero-title">
                    DIGITAL MARKETING <br />
                    <span className="highlight">WITH A HUMAN TOUCH</span>
                </h1>
                <p className="hero-subtitle">
                    Akthar Ali — Digital Marketing Specialist based in AlKhobar, KSA.
                </p>
                <a href="https://drive.google.com/file/d/1iLwekM3mYcWu0QduNaCDtiAG_bKty8LO/view" target="_blank" rel="noopener noreferrer" className="resume-btn">
                    View Resume
                </a>
            </div>
            <RocketAnimation />
        </section>
    );
};

export default Hero;
