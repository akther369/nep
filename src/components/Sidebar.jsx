import React from 'react';

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <div className="logo">AA.</div>
            <nav className="nav">
                <ul className="nav-list">
                    {['hero', 'about', 'work', 'certifications', 'skills', 'contact'].map((item) => (
                        <li key={item}>
                            <a href={`#${item}`} className="nav-link">
                                {item === 'hero' ? 'Home' : item}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="social">
                {/* Icons could go here */}
            </div>
        </aside>
    );
};

export default Sidebar;
