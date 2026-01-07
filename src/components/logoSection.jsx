import React, { useState } from 'react';
import { Play } from 'lucide-react'; // Import Play icon from lucide-react

// Import your logo images from assets
import l1 from '../assets/l1.webp';
import l2 from '../assets/l2.png';
import l3 from '../assets/l3.png';
import l4 from '../assets/l4.png';
import l5 from '../assets/l5.webp';

const LogoSection = () => {
    const logos = [l1, l2, l3, l4, l5];

    // Add state for video modal
    const [isVideoOpen, setIsVideoOpen] = useState(false);

    // Define toggle function
    const toggleVideo = () => {
        setIsVideoOpen(!isVideoOpen);
    };

    // Video source (replace with your actual video URL)
    const videoSrc = "https://www.youtube.com/embed/your-video-id";

    return (
        <section className="logo-section-wrapper">
            <div className="trusted-header">
                <p>TRUSTED BY TOP BRANDS AND INDIVIDUALS WORLDWIDE</p>
            </div>

            {/* Infinite Left-to-Right Logo Scroll */}
            <div className="logo-carousel-container">
                <div className="logo-track ltr-animation">
                    {[...logos, ...logos, ...logos].map((logo, index) => (
                        <div key={index} className="logo-img-card">
                            <img src={logo} alt={`Brand Logo ${index}`} />
                        </div>
                    ))}
                </div>
            </div>

            <section className="feature-section">
                <div className="feature-container">
                    <button className="library-badge">Discover Master Library</button>

                    <h2 className="feature-title">
                        Sell or use market-ready <br />
                        <span className="red-text">products under your name</span>
                    </h2>

                    <p className="feature-description">
                        Skip the research, writing, designing, or costly outsourcing.
                        Start using done-for-you content to grow your sales, audience,
                        and authority in no time.
                    </p>

                    <button className="watch-btn" onClick={toggleVideo}>
                        <div className="play-icon">
                            
                                <Play size={20} color='black' />
                            
                        </div>
                        Watch Explainer Video
                    </button>
                </div>

                {/* Video Modal Overlay */}
                {isVideoOpen && (
                    <div className="video-modal" onClick={toggleVideo}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <button className="close-modal" onClick={toggleVideo}>&times;</button>
                            <div className="iframe-wrapper">
                                <iframe
                                    src={videoSrc}
                                    title="Explainer Video"
                                    frameBorder="0"
                                    allow="autoplay; encrypted-media"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        </div>
                    </div>
                )}
            </section>
        </section>
    );
};

export default LogoSection;