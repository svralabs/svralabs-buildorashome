import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/Home.module.css';
import ProjectCard from '../components/ProjectCard';

const featuredProjects = [
  {
    id: 1,
    title: 'E-commerce Platform',
    description: 'A full-featured e-commerce solution with payment integration and inventory management.',
    image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    link: '/projects/ecommerce'
  },
  {
    id: 2,
    title: 'Healthcare Dashboard',
    description: 'A comprehensive dashboard for healthcare providers to manage patient data and appointments.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    link: '/projects/healthcare'
  },
  {
    id: 3,
    title: 'Fitness Tracker',
    description: 'A mobile app to track workouts, nutrition, and progress with personalized coaching.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    link: '/projects/fitness'
  },
  {
    id: 4,
    title: 'Real Estate Portal',
    description: 'A platform to list, search, and manage real estate properties with advanced filtering.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    link: '/projects/realestate'
  },
  {
    id: 5,
    title: 'Education Management System',
    description: 'A system for schools to manage students, courses, and grades with reporting tools.',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    link: '/projects/education'
  },
  {
    id: 6,
    title: 'Social Network App',
    description: 'A social networking platform with messaging, groups, and event management features.',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    link: '/projects/social'
  }
];

const testimonials = [
  {
    id: 1,
    text: 'SVRALABS transformed our business with their custom software solution. The team was professional and delivered exactly what we needed.',
    author: 'Sarah Johnson',
    role: 'CEO, TechCorp',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg'
  },
  {
    id: 2,
    text: 'Working with SVRALABS was a game-changer for our startup. Their expertise in web development helped us launch our product faster than expected.',
    author: 'Michael Chen',
    role: 'Founder, StartupX',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
  },
  {
    id: 3,
    text: 'The mobile app SVRALABS built for us has been a huge success. The team was responsive, creative, and delivered on time and within budget.',
    author: 'Emily Rodriguez',
    role: 'Product Manager, AppWorks',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg'
  },
  {
    id: 4,
    text: 'SVRALABS developed a powerful dashboard for our data analytics needs. The solution is intuitive and has significantly improved our workflow.',
    author: 'David Wilson',
    role: 'Data Analyst, AnalyticsPro',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg'
  },
  {
    id: 5,
    text: 'The e-commerce platform SVRALABS created for us has driven our online sales. The team understood our business needs and delivered a fantastic product.',
    author: 'Jennifer Lee',
    role: 'E-commerce Manager, ShopEase',
    avatar: 'https://randomuser.me/api/portraits/women/22.jpg'
  },
  {
    id: 6,
    text: 'SVRALABS developed a custom CRM system that has streamlined our customer management process. The solution is user-friendly and has saved us countless hours.',
    author: 'Robert Taylor',
    role: 'Operations Manager, CRM Solutions',
    avatar: 'https://randomuser.me/api/portraits/men/75.jpg'
  }
];

export default function Home() {
  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <h1>Building Digital Solutions for Your Business</h1>
        <p>We create innovative software solutions tailored to your needs</p>
        <Link to="/projects" className={styles.btn}>View Our Work</Link>
      </section>

      {/* Featured Projects Carousel */}
      <section className={styles.carousel}>
        <h2 className={styles['carousel-title']}>Featured Projects</h2>
        <div className={styles['projects-grid']}>
          {featuredProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className={styles.testimonials}>
        <h2 className={styles['testimonials-title']}>What Our Clients Say</h2>
        <div className={styles['testimonials-grid']}>
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className={styles['testimonial-card']}>
              <p className={styles['testimonial-text']}>{testimonial.text}</p>
              <div className={styles['testimonial-author']}>
                <img src={testimonial.avatar} alt={testimonial.author} className={styles['testimonial-avatar']} />
                <div>
                  <h4 className={styles['testimonial-name']}>{testimonial.author}</h4>
                  <p className={styles['testimonial-role']}>{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <h2>Ready to Start Your Project?</h2>
        <p>Let's discuss how we can help bring your ideas to life</p>
        <Link to="/contact" className={styles.btn}>Contact Us</Link>
      </section>
    </div>
  );
}
