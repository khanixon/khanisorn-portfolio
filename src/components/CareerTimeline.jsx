// Career Timeline Component for Portfolio Web
// Generated from Career Profile data

import React, { useState } from 'react';
import styles from './CareerTimeline.module.css';

export default function CareerTimeline() {
  const [expandedId, setExpandedId] = useState(null);

  const careerData = [
    {
      id: 1,
      period: 'พ.ย. 2568 - ปัจจุบัน',
      company: 'Freelance',
      position: 'Full-stack Developer',
      description: 'Freelance work with focus on modern web and mobile applications',
      highlights: [
        'ออกแบบ UX/UI ด้วย Figma พร้อมวางสถาปัตยกรรมระบบและ database',
        'พัฒนา Web และ Mobile Application ด้วย React (Next.js) และ Flutter',
        'วาง CI/CD pipeline ด้วย GitLab CI ตั้งแต่ build จนถึง deploy บน AWS',
      ],
      tags: ['Figma', 'Next.js', 'Flutter', 'AWS', 'CI/CD'],
    },
    {
      id: 2,
      period: 'ก.ค. 2566 - ส.ค. 2568',
      company: 'แมพพ้อยท์เอเซีย โลจิสติกส์ โซลูชั่นส์',
      position: 'Full-stack Developer (Programmer)',
      description: 'Developed mobile and web applications for logistics management',
      highlights: [
        'ออกแบบ UX/UI ด้วย Figma และพัฒนา Mobile Application ด้วย Flutter และ React Native',
        'พัฒนา Web Dashboard ด้วย React (Next.js) พร้อม integrate Google Maps API',
        'ดูแล store policy และติดตามวิเคราะห์ผู้ใช้งานผ่าน Google Play Console และ App Store Connect',
      ],
      projects: [
        { name: 'School Transport App', link: '#' },
        { name: 'eZView Lite', link: '#' },
        { name: 'DLD e-Tracking', link: '#' },
      ],
      tags: ['Flutter', 'React Native', 'Next.js', 'Google Maps', 'Firebase'],
    },
    {
      id: 3,
      period: 'เม.ย. 2565 - มิ.ย. 2565',
      company: 'สำนักเทคโนโลยีดิจิทัล มหาวิทยาลัยขอนแก่น',
      position: 'System Developer',
      description: 'Developed embedded systems and IoT solutions',
      highlights: [
        'พัฒนาระบบจดจำป้ายทะเบียนรถด้วย Python แสดงผลแบบ real-time บนป้าย LED',
        'เขียนโปรแกรมและติดตั้ง Raspberry Pi เพื่อควบคุมอุปกรณ์ฮาร์ดแวร์',
      ],
      tags: ['Python', 'Raspberry Pi', 'Embedded Systems', 'Computer Vision'],
    },
  ];

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className={styles.timelineSection} id="career">
      <div className={styles.container}>
        <h2 className={styles.title}>Career Journey</h2>
        <p className={styles.subtitle}>ประวัติการทำงาน และประสบการณ์ที่สำคัญ</p>

        <div className={styles.timeline}>
          {careerData.map((item, index) => (
            <div key={item.id} className={styles.timelineItem}>
              {/* Timeline dot and line */}
              <div className={styles.timelineDot}>
                <div className={styles.dot}></div>
                {index !== careerData.length - 1 && (
                  <div className={styles.line}></div>
                )}
              </div>

              {/* Card */}
              <div
                className={`${styles.card} ${expandedId === item.id ? styles.expanded : ''}`}
                onClick={() => toggleExpand(item.id)}
              >
                <div className={styles.cardHeader}>
                  <div>
                    <h3 className={styles.position}>{item.position}</h3>
                    <p className={styles.company}>{item.company}</p>
                    <p className={styles.period}>{item.period}</p>
                  </div>
                  <div className={styles.chevron}>
                    {expandedId === item.id ? '▼' : '▶'}
                  </div>
                </div>

                {/* Expandable content */}
                {expandedId === item.id && (
                  <div className={styles.cardContent}>
                    <p className={styles.description}>{item.description}</p>

                    <div className={styles.highlights}>
                      <h4>ความรับผิดชอบหลัก:</h4>
                      <ul>
                        {item.highlights.map((highlight, idx) => (
                          <li key={idx}>{highlight}</li>
                        ))}
                      </ul>
                    </div>

                    {item.projects && (
                      <div className={styles.projects}>
                        <h4>โปรเจกต์:</h4>
                        <ul>
                          {item.projects.map((project, idx) => (
                            <li key={idx}>
                              <a href={project.link}>{project.name}</a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className={styles.tags}>
                      {item.tags.map((tag, idx) => (
                        <span key={idx} className={styles.tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
