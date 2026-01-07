import React from 'react';

const Infoproducts = () => {
  return (
    <section className="hero-container">
      {/* 1. Social Proof Row */}
      <div className="social-proof">
        <div className="avatar-group">
          <img src="https://i.pravatar.cc/100?u=1" alt="user" className="avatar" />
          <img src="https://i.pravatar.cc/100?u=2" alt="user" className="avatar" />
          <img src="https://i.pravatar.cc/100?u=3" alt="user" className="avatar" />
          <img src="https://i.pravatar.cc/100?u=4" alt="user" className="avatar" />
          <img src="https://i.pravatar.cc/100?u=5" alt="user" className="avatar" />
        </div>
        <div className="rating-info">
          <div className="stars">★★★★★</div>
          <p className="creator-count">20 000+ creators</p>
        </div>
      </div>

      {/* 2. Main Heading */}
      <h1 className="hero-title">
        Done-for-You Infoproducts <br />
        <span className="highlight-text">to Grow Your Business</span>
      </h1>

      {/* 3. Subtext */}
      <p className="hero-subtitle">
        You can instantly have your own ebooks, courses, and more to sell or <br />
        plug into your offers. Without high investments or months of creation.
      </p>

      {/* 4. Checklist */}
      <div className="checklist">
        <div className="check-item">
          <span className="check-icon">✓</span> Pre-Made Products
        </div>
        <div className="check-item">
          <span className="check-icon">✓</span> Fully Custom Creation
        </div>
      </div>

      {/* 5. Search Bar */}
      <div className="search-wrapper">
        <div className="search-bar">
          <input type="text" placeholder="Find your next winning products" />
          <button className="search-btn">
             <svg width="20" height="20" fill="white" viewBox="0 0 24 24">
                <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
             </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Infoproducts;