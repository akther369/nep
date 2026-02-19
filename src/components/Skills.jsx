import React from 'react';

const Skills = () => {
    const skills = [
        'Google Ads', 'Meta Ads', 'SEO', 'Audience Segmentation',
        'GA4', 'WordPress', 'Webflow', 'HubSpot', 'SEMrush'
    ];

    return (
        <section id="skills" className="section skills-section">
            <div className="container">
                <h2 className="skills-heading">SKILLS</h2>
                <div className="skills-grid">
                    {skills.map((skill, index) => (
                        <div key={index} className="skill-pill">
                            {skill}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
