import React, { useState, useEffect, useRef } from 'react';
import TeamMember from '../components/TeamMember';
import styles from '../styles/About.module.css';

const teamMembers = [
  {
    name: 'John Doe',
    position: 'CEO',
    bio: 'John has over 20 years of experience in the construction industry and is passionate about building sustainable communities.',
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  },
  {
    name: 'Jane Smith',
    position: 'CTO',
    bio: 'Jane is a tech visionary with expertise in project management software and construction automation.',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  },
  {
    name: 'Mike Johnson',
    position: 'Head of Operations',
    bio: 'Mike brings extensive experience in construction project management and team leadership.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  },
  {
    name: 'Sarah Williams',
    position: 'Marketing Director',
    bio: 'Sarah is a creative marketing professional with a focus on brand development and customer engagement.',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
  }
];

const timelineEvents = [
  {
    year: '2010',
    description: 'Company founded with a mission to revolutionize the construction industry through innovative technology.',
    side: 'left'
  },
  {
    year: '2012',
    description: 'Launched our first project management software, Buildora, which quickly gained traction among contractors.',
    side: 'right'
  },
  {
    year: '2015',
    description: 'Expanded our team to 50 employees and opened our first international office in Canada.',
    side: 'left'
  },
  {
    year: '2018',
    description: 'Introduced AI-powered features in Buildora, significantly improving project efficiency and accuracy.',
    side: 'right'
  },
  {
    year: '2020',
    description: 'Achieved 10,000 active users on our platform and received multiple industry awards for innovation.',
    side: 'left'
  },
  {
    year: '2022',
    description: 'Expanded to Europe with offices in Germany and France, solidifying our position as a global leader.',
    side: 'right'
  }
];

const statsData = [
  { number: 5000, label: 'Projects Completed' },
  { number: 2500, label: 'Happy Clients' },
  { number: 150, label: 'Team Members' },
  { number: 10, label: 'Years in Business' }
];

export default function About() {
  const [counts, setCounts] = useState(statsData.map(() => 0));
  const statsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const intervals = statsData.map((stat, index) => {
            let currentCount = 0;
            return setInterval(() => {
              if (currentCount < stat.number) {
                currentCount += Math.ceil(stat.number / 100);
                setCounts(prevCounts => {
                  const newCounts = [...prevCounts];
                  newCounts[index] = currentCount;
                  return newCounts;
                });
              } else {
                clearInterval(intervals[index]);
              }
            }, 20);
          });
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, []);

  return (
    <div>
      {/* Team Section */}
      <section className={styles.teamSection}>
        <div className="container mx-auto px-4">
          <h2 className={styles.teamTitle}>Our Team</h2>
          <div className={styles.teamGrid}>
            {teamMembers.map((member, index) => (
              <TeamMember key={index} {...member} />
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className={styles.timelineSection}>
        <div className="container mx-auto px-4">
          <h2 className={styles.timelineTitle}>Our Journey</h2>
          <div className={styles.timelineContainer}>
            {timelineEvents.map((event, index) => (
              <div key={index} className={`${styles.timelineItem} ${styles[event.side]}`}>
                <div className={styles.timelineContent}>
                  <h3 className={styles.timelineYear}>{event.year}</h3>
                  <p className={styles.timelineDescription}>{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.statsSection} ref={statsRef}>
        <div className="container mx-auto px-4">
          <h2 className={styles.statsTitle}>Our Achievements</h2>
          <div className={styles.statsGrid}>
            {statsData.map((stat, index) => (
              <div key={index} className={styles.statItem}>
                <div className={styles.statNumber}>{counts[index]}+</div>
                <div className={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission/Vision Section */}
      <section className={styles.missionSection}>
        <div className="container mx-auto px-4">
          <h2 className={styles.missionTitle}>Our Mission & Vision</h2>
          <div className={styles.missionContent}>
            <p>Our mission is to transform the construction industry through innovative technology and exceptional service. We strive to provide our clients with the most efficient, accurate, and user-friendly project management solutions available.</p>
            <p>Our vision is to become the leading global provider of construction technology, empowering contractors and developers to build better projects, faster and more profitably.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
