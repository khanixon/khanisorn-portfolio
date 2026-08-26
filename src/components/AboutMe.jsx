// About Me Component for Portfolio Web
// Generated from Career Profile & Master Resume from Obsidian

import React from 'react';
import styles from './AboutMe.module.css';

export default function AboutMe() {
  return (
    <section className={styles.aboutSection} id="about">
      <div className={styles.container}>
        {/* Hero / Intro */}
        <div className={styles.intro}>
          <div className={styles.introContent}>
            <h1 className={styles.title}>คณิศร จันทร์พรม (KNITZ)</h1>
            <p className={styles.subtitle}>Full-stack Developer & Digital Product Builder</p>
            
            <p className={styles.description}>
              ผมเป็น Full-stack Developer ที่มีประสบการณ์กว่า 5 ปี ในการออกแบบและพัฒนา Web & Mobile Application 
              พร้อมความสามารถด้าน Backend Development, Infrastructure/DevOps บน Cloud 
              โดยมี Portfolio ที่หลากหลาย ตั้งแต่ Logistics, Education, Automotive จนถึง Digital Marketplace
            </p>

            <p className={styles.summary}>
              ผมเชื่อว่าการเขียนโค้ดที่ดี มาจากการเข้าใจปัญหาของผู้ใช้งานอย่างลึกซึ้ง 
              และการออกแบบระบบที่ scalable, maintainable, และตอบโจทย์ธุรกิจได้อย่างแท้จริง
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>5+</span>
            <span className={styles.statLabel}>Years Experience</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>15+</span>
            <span className={styles.statLabel}>Projects Completed</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>3</span>
            <span className={styles.statLabel}>Companies</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>7</span>
            <span className={styles.statLabel}>Tech Stacks</span>
          </div>
        </div>

        {/* Current Focus */}
        <div className={styles.focus}>
          <h2>What I'm Focused On</h2>
          <div className={styles.focusGrid}>
            <div className={styles.focusCard}>
              <h3>Backend Development</h3>
              <p>NestJS · PostgreSQL · API Design · System Architecture</p>
            </div>
            <div className={styles.focusCard}>
              <h3>Infrastructure & DevOps</h3>
              <p>Docker · AWS · CI/CD Pipelines · Database Design</p>
            </div>
            <div className={styles.focusCard}>
              <h3>Cross-Platform Frontend</h3>
              <p>React (Next.js) · Flutter · Responsive Design · UI/UX</p>
            </div>
            <div className={styles.focusCard}>
              <h3>Digital Product</h3>
              <p>Figma · User Research · Problem-Solving · Mentoring</p>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className={styles.cta}>
          <h2>Let's Build Something Great</h2>
          <p>หากคุณมีโปรเจกต์ที่ต้องการความช่วยเหลือหรือต้องการคุยกันเพิ่มเติม</p>
          <div className={styles.ctaButtons}>
            <a href="mailto:leo.knitz@gmail.com" className={styles.btnPrimary}>
              📧 Send Email
            </a>
            <a href="https://github.com/khanixon" className={styles.btnSecondary} target="_blank" rel="noopener noreferrer">
              💻 GitHub Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
