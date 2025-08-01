import React, { useState } from 'react';
import './Gallery.css';

export default function ProductImageGallery() {
  const images = [
    '/Brazzilwood.webp',
    '/thumb1.jpg',
    '/thumb2.jpg'
  ];

  const [mainImage, setMainImage] = useState(images[0]);

  return (
    <div className="gallery">
      <img className="main-image" src={mainImage} alt="Brazilwood" />
      <div className="thumbnails">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Thumbnail ${index + 1}`}
            className={mainImage === img ? 'active-thumb' : ''}
            onClick={() => setMainImage(img)}
          />
        ))}
      </div>
    </div>
  );
}
