// Skills Display Component for Portfolio Web
// Generated from Master Resume

import React, { useState } from 'react';
import styles from './SkillsDisplay.module.css';

export default function SkillsDisplay() {
  const [activeCategory, setActiveCategory] = useState('technical');

  const skillsData = {
    technical: {
      title: 'Technical Skills',
      description: 'Languages, Frameworks, and Tools',
      skills: [
        {
          category: 'Languages',
          items: ['JavaScript / TypeScript', 'Dart', 'C#', 'Go', 'Python'],
        },
        {
          category: 'Frontend Frameworks',
          items: ['React', 'Next.js', 'React Native (Expo)', 'Flutter'],
        },
        {
          category: 'Backend Development',
          items: ['NestJS', 'Express.js', 'Node.js', 'REST API Design'],
        },
        {
          category: 'Databases',
          items: ['PostgreSQL', 'MongoDB', 'Redis', 'Firebase'],
        },
        {
          category: 'Cloud & Infrastructure',
          items: ['Docker', 'AWS (EC2, S3, Lambda)', 'Terraform', 'Vercel', 'Netlify'],
        },
        {
          category: 'DevOps & CI/CD',
          items: ['GitLab CI/CD', 'Fastlane', 'GitHub Actions'],
        },
        {
          category: 'Design Tools',
          items: ['Figma', 'Adobe Illustrator', 'Affinity Designer'],
        },
        {
          category: 'Testing & QA',
          items: ['Jest', 'Vitest', 'Postman', 'Playwright', 'Storybook'],
        },
      ],
    },
    soft: {
      title: 'Soft Skills',
      description: 'Professional & Interpersonal Abilities',
      skills: [
        {
          category: 'Problem Solving',
          items: [
            'วิเคราะห์ปัญหาเป็นระบบ',
            'Breaking down complex problems',
            'Root cause analysis',
            'Innovative solution thinking',
          ],
        },
        {
          category: 'Leadership & Communication',
          items: [
            'Mentoring junior developers',
            'Clear communication across teams',
            'Presentation skills',
            'Documentation excellence',
          ],
        },
        {
          category: 'Project Management',
          items: [
            'Self-directed work',
            'Time management',
            'Agile/Scrum practices',
            'Jira, Asana, Slack',
          ],
        },
        {
          category: 'Continuous Learning',
          items: [
            'Growth mindset',
            'Adaptability to new technologies',
            'Self-improvement',
            'Knowledge sharing',
          ],
        },
        {
          category: 'Critical Thinking',
          items: [
            'Data-driven decision making',
            'Evaluating trade-offs',
            'Long-term thinking',
            'Quality-focused approach',
          ],
        },
      ],
    },
  };

  const currentSkills = skillsData[activeCategory];

  return (
    <section className={styles.skillsSection} id="skills">
      <div className={styles.container}>
        <h2 className={styles.title}>Skills & Expertise</h2>
        <p className={styles.subtitle}>
          ทักษะและความสามารถที่ฉันพัฒนามาตลอดสัตว์ปี
        </p>

        {/* Tab Navigation */}
        <div className={styles.tabNav}>
          <button
            className={`${styles.tab} ${activeCategory === 'technical' ? styles.active : ''}`}
            onClick={() => setActiveCategory('technical')}
          >
            <span className={styles.tabIcon}>💻</span>
            Technical Skills
          </button>
          <button
            className={`${styles.tab} ${activeCategory === 'soft' ? styles.active : ''}`}
            onClick={() => setActiveCategory('soft')}
          >
            <span className={styles.tabIcon}>🎯</span>
            Soft Skills
          </button>
        </div>

        {/* Skills Content */}
        <div className={styles.tabContent}>
          <div className={styles.contentHeader}>
            <h3>{currentSkills.title}</h3>
            <p>{currentSkills.description}</p>
          </div>

          <div className={styles.skillsGrid}>
            {currentSkills.skills.map((skillGroup, index) => (
              <div key={index} className={styles.skillGroup}>
                <h4 className={styles.groupTitle}>{skillGroup.category}</h4>
                <div className={styles.itemsList}>
                  {skillGroup.items.map((item, idx) => (
                    <div key={idx} className={styles.skillItem}>
                      <span className={styles.skillCheckmark}>✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className={styles.ctaBox}>
          <h3>Interested in these skills?</h3>
          <p>
            Let me know what kind of project you have in mind, and we can discuss
            how my expertise can contribute to your success.
          </p>
          <a href="mailto:leo.knitz@gmail.com" className={styles.ctaLink}>
            Get in Touch →
          </a>
        </div>
      </div>
    </section>
  );
}
