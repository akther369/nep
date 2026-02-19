import React from 'react';

const Experience = () => {
    const jobs = [
        {
            role: 'Digital Marketing Executive',
            company: 'AdzProHub',
            period: 'May 2025 – Oct 2025',
            description: 'Focused on Google/Meta Ads, SEO optimization, and performance analytics.',
        },
        {
            role: 'Social Media Manager',
            company: 'Emke Silks',
            period: 'May 2024 – Apr 2025',
            description: 'Managed audience engagement, content strategy, and campaign themes.',
        },
    ];

    return (
        <section id="work" className="section">
            <div className="container">
                <h2 className="section-heading">EXPERIENCE</h2>
                <div className="experience-timeline">
                    {jobs.map((job, index) => (
                        <div key={index} className="job-item">
                            <span className="job-period">{job.period}</span>
                            <div className="job-details">
                                <h3 className="job-role">{job.role}</h3>
                                <h4 className="job-company">{job.company}</h4>
                                <p className="job-desc">{job.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
