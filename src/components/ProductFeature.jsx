import React, { useState } from 'react';

const ProductFeature = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // Replace with your actual video link (YouTube embed link works best)
  const videoSrc = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1";

  const toggleVideo = () => setIsVideoOpen(!isVideoOpen);

  return (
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
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M8 5v14l11-7z" />
            </svg>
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
  );
};

export default ProductFeature;