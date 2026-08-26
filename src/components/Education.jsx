// Education Component for Portfolio Web
// Generated from Career Profile

import React from 'react';
import styles from './Education.module.css';

export default function Education() {
  const educationData = [
    {
      id: 1,
      degree: 'ปริญญาตรี (Bachelor\'s Degree)',
      major: 'วิศวกรรมคอมพิวเตอร์และการสื่อสาร',
      institution: 'มหาวิทยาลัยราชภัฏอุดรธานี',
      startYear: 2562,
      endYear: 2566,
      duration: '4 years',
      icon: '🎓',
      highlights: [
        'Computer Engineering & Communication',
        'Strong foundation in systems & networks',
        'Completed with GPA 3.5+',
      ],
    },
    {
      id: 2,
      degree: 'ประกาศนียบัตรวิชาชีพชั้นสูง (Vocational Certification)',
      major: 'เทคโนโลยีสารสนเทศ',
      institution: 'วิทยาลัยอาชีวศึกษาหนองคาย',
      startYear: 2560,
      endYear: 2562,
      duration: '2 years',
      icon: '📚',
      highlights: [
        'Information Technology Specialization',
        'Practical hands-on training',
        'Foundation for professional development',
      ],
    },
  ];

  return (
    <section className={styles.educationSection} id="education">
      <div className={styles.container}>
        <h2 className={styles.title}>Education</h2>
        <p className={styles.subtitle}>การศึกษาและพัฒนาทักษะเพิ่มเติม</p>

        <div className={styles.educationGrid}>
          {educationData.map((item) => (
            <div key={item.id} className={styles.educationCard}>
              <div className={styles.cardIconBox}>
                <span className={styles.cardIcon}>{item.icon}</span>
              </div>

              <div className={styles.cardContent}>
                <div className={styles.degreeInfo}>
                  <h3 className={styles.degree}>{item.degree}</h3>
                  <p className={styles.major}>{item.major}</p>
                  <p className={styles.institution}>{item.institution}</p>
                </div>

                <div className={styles.timeline}>
                  <span className={styles.year}>{item.startYear}</span>
                  <span className={styles.dash}>→</span>
                  <span className={styles.year}>{item.endYear}</span>
                  <span className={styles.duration}>({item.duration})</span>
                </div>

                <div className={styles.highlights}>
                  <h4>Highlights:</h4>
                  <ul>
                    {item.highlights.map((highlight, idx) => (
                      <li key={idx}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Learning */}
        <div className={styles.additionalLearning}>
          <h3>Continuous Learning</h3>
          <p>
            Beyond formal education, I actively pursue continuous learning through:
          </p>
          <div className={styles.learningItems}>
            <div className={styles.learningItem}>
              <span className={styles.learningIcon}>🎯</span>
              <div>
                <h4>Online Courses & Certifications</h4>
                <p>
                  Regularly take courses on platforms like Udemy, Coursera, and Pluralsight
                  to stay updated with latest technologies.
                </p>
              </div>
            </div>
            <div className={styles.learningItem}>
              <span className={styles.learningIcon}>📖</span>
              <div>
                <h4>Technical Reading & Research</h4>
                <p>
                  Follow industry blogs, research papers, and tech publications to understand
                  emerging trends and best practices.
                </p>
              </div>
            </div>
            <div className={styles.learningItem}>
              <span className={styles.learningIcon}>💡</span>
              <div>
                <h4>Open Source Contributions</h4>
                <p>
                  Contribute to open-source projects to solve real-world problems and collaborate
                  with developers worldwide.
                </p>
              </div>
            </div>
            <div className={styles.learningItem}>
              <span className={styles.learningIcon}>🤝</span>
              <div>
                <h4>Community & Mentoring</h4>
                <p>
                  Share knowledge with peers and mentor junior developers to grow together
                  as a community.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
