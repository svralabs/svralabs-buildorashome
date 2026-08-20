import React from 'react';
import styles from '../styles/About.module.css';

export default function TeamMember({ name, position, bio, imageUrl }) {
  return (
    <div className={styles.teamCard}>
      <img src={imageUrl} alt={name} className={styles.teamImage} />
      <div className={styles.teamInfo}>
        <h3 className={styles.teamName}>{name}</h3>
        <p className={styles.teamPosition}>{position}</p>
        <p className={styles.teamBio}>{bio}</p>
      </div>
    </div>
  );
}
