import React from 'react';
import face from '../assets/akthar_face.png';

const RocketAnimation = () => {
    return (
        <div className="rocket-container">
            <div className="rocket-body">
                <div className="fin-top"></div>
                <div className="window">
                    <img src={face} alt="Akthar" className="face-img" />
                </div>
                <div className="fin-bottom"></div>
                <div className="exhaust"></div>
            </div>
        </div>
    );
};

export default RocketAnimation;
