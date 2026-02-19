import React from 'react';

const Certifications = () => {
    const certs = [
        {
            name: 'Microsoft Azure Fundamentals',
            link: null,
            issuer: 'Microsoft'
        },
        {
            name: 'Introduction to Cyber Security',
            link: 'https://drive.google.com/file/d/1i8rs9Xye_U6-V3tLJV3mg3U2Y9nVmI7D/view?usp=sharing',
            issuer: 'Coursera'
        },
        {
            name: 'Introduction to Cyber Security',
            link: 'https://drive.google.com/file/d/1nxM7jjjRl_Eeq9Ty1_hYPU12iPFYqW83/view?usp=sharing',
            issuer: 'Infosys'
        },
        {
            name: 'Fundamentals of Digital Marketing',
            link: 'https://skillshop.exceedlms.com/student/award/tyzUEhqMHLUmNLiJcvQE9Chn',
            issuer: 'Google'
        },
        {
            name: 'Content Marketing',
            link: 'https://app-na2.hubspot.com/academy/achievements/fppfkmxw/en/1/akthar-ali/content-marketing',
            issuer: 'HubSpot'
        },
        {
            name: 'On-Page SEO Essentials',
            link: 'https://static.semrush.com/academy/certificates/6a3e96f319/akthar-ali_25.pdf',
            issuer: 'SEMrush'
        },
        {
            name: 'Data Science & Cloud Computing',
            link: null,
            issuer: 'Intro Course'
        }
    ];

    return (
        <section id="certifications" className="section">
            <div className="container">
                <h2 className="section-heading">CERTIFICATIONS</h2>
                <div className="certs-grid">
                    {certs.map((cert, index) => (
                        <a
                            key={index}
                            href={cert.link || '#'}
                            target={cert.link ? "_blank" : "_self"}
                            rel="noopener noreferrer"
                            className={`cert-card ${!cert.link ? 'no-link' : ''}`}
                        >
                            <h3 className="cert-name">{cert.name}</h3>
                            <span className="cert-issuer">{cert.issuer}</span>
                            {cert.link && <span className="cert-arrow">↗</span>}
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
