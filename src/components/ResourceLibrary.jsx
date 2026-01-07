import React from 'react';


const ResourceLibrary = () => {
  return (
    <section className="library-dashboard">
      <div className="dashboard-wrapper">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-logo">ENTREPEDIA</div>
          <nav className="sidebar-nav">
            <div className="nav-group">
              <label>MASTER LIBRARY</label>
              <a href="#" className="active">Home</a>
              <a href="#">Popular</a>
              <a href="#">Product Requests</a>
            </div>
            <div className="nav-group">
              <label>RESOURCES</label>
              <a href="#">Special Deals <span className="badge">NEW</span></a>
              <a href="#">Book Covers <span className="badge">NEW</span></a>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="library-content">
          <header className="library-header">
            <h2>Resource Library</h2>
            <p>Browse our collection of entrepreneurial resources, tools, and templates</p>
          </header>

          <div className="featured-banner">
            <div className="banner-text">
              <span className="label">LISTICLE</span>
              <h1>13 Sales Moves That Make You A Top Closer</h1>
              <p>Listicle designed to help your customers close more deals by using smart sales moves.</p>
              <div className="banner-btns">
                <button className="download-btn">Download</button>
                <button className="learn-more">Learn More →</button>
              </div>
            </div>
            <div className="banner-image">
               {/* Replace with your chess/graphic asset */}
               <img src="/path-to-chess-image.jpg" alt="Featured" />
            </div>
          </div>
        </main>
      </div>
    </section>
  );
};

export default ResourceLibrary;