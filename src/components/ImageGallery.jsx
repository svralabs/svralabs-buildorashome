import React, { useState } from 'react';
import styles from '../styles/ProjectDetail.module.css';

export default function ImageGallery({ images }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className={styles.imageGallery}>
      <div className={styles.mainImageContainer}>
        <img
          src={images[activeIndex]}
          alt={`Project view ${activeIndex + 1}`}
          className={styles.mainImage}
        />
      </div>

      <div className={styles.thumbnailContainer}>
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Thumbnail ${index + 1}`}
            className={`${styles.thumbnail} ${index === activeIndex ? styles.activeThumbnail : ''}`}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}
