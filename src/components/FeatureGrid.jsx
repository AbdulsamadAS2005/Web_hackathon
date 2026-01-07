import React from 'react';

const FeatureGrid = () => {
  const features = [
    { title: "Demanded Content", desc: "Best-selling topics that people really buy. Based on market research.", type: "light" },
    { title: "Private Label Rights", desc: "Fully rebrand, edit, and use as you want. Without any restrictions.", type: "red" },
    { title: "1000+", subtitle: "Digital Products", desc: "Almost unlimited selection of content in one of the biggest libraries out there.", type: "dark" },
    { title: "15 Media Formats", desc: "Ebooks, Courses, Audios, Templates, Prompts, Notion Systems + more.", type: "light" },
    { title: "Constantly Updated", desc: "We add 20 new products every week to meet the latest trends.", type: "light" },
    { title: "Created by Experts", desc: "Each product is made in-house by our team. World-class standards.", type: "light" }
  ];

  return (
    <section className="feature-grid-section">
      <div className="grid-container">
        {features.map((item, index) => (
          <div key={index} className={`feature-card ${item.type}`}>
            {item.subtitle && <span className="card-subtitle">{item.subtitle}</span>}
            <h3 className="card-title">{item.title}</h3>
            {item.type === "dark" && <h3 className="card-title-main">Digital Products</h3>}
            <p className="card-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureGrid;