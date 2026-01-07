import React from 'react';

// Importing images from assets
// Adjust the file extension (.jpg, .png, etc.) to match your actual files
import p1 from '../assets/p1.jpeg';
import p2 from '../assets/p2.jpeg';
import p3 from '../assets/p3.jpeg';
import p4 from '../assets/p4.jpeg';
import p5 from '../assets/p5.jpeg';
import p6 from '../assets/p6.jpeg';
import p7 from '../assets/p7.jpeg';
import p8 from '../assets/p8.jpeg';
import p9 from '../assets/p9.jpeg';
import p10 from '../assets/p10.jpeg';

const ProductCarousel = () => {
  const images = [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10];

  return (
    <section className="carousel-section">
      <p className="browse-text">Browse 1000+ resources</p>
      
      <div className="carousel-container">
        <div className="carousel-track">
          {/* Render first set of 10 images */}
          {images.map((img, index) => (
            <div key={`first-${index}`} className="product-card">
              <img src={img} alt={`Product ${index + 1}`} className="product-image" />
            </div>
          ))}
          
          {/* Render duplicate set of 10 images for infinite loop */}
          {images.map((img, index) => (
            <div key={`second-${index}`} className="product-card">
              <img src={img} alt={`Product-dup ${index + 1}`} className="product-image" />
            </div>
          ))}
        </div>
      </div>

      <div className="trusted-footer">
        TRUSTED BY TOP BRANDS AND INDIVIDUALS WORLDWIDE
      </div>
    </section>
  );
};

export default ProductCarousel;