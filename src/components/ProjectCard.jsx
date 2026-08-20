import React from 'react';
import styles from '../styles/Home.module.css';

export default function ProjectCard({ project }) {
  return (
    <div className={styles['project-card']}>
      <img src={project.image} alt={project.title} className={styles['project-image']} />
      <div className={styles['project-content']}>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <a href={project.link} className={styles.btn}>View Project</a>
      </div>
    </div>
  );
}
