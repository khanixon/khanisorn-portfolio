// KNITZ Portfolio Content
import type { Blog, Gallery, Home, Newsletter, Person, Projects, Social } from "@/types";

const person: Person = {
  firstName: "Khanisorn",
  lastName: "Chanthaprom",
  name: `Khanisorn Chanthaprom`,
  role: "Full-stack Developer",
  avatar: "/images/avatar.jpg",
  email: "leo.knitz@gmail.com",
  phone: "063-5167320",
  location: "Asia/Bangkok",
  languages: ["Thai", "English"],
  locale: "en",
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/khanixon",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://linkedin.com/in/khanisorn",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "About Me",
  title: `${person.name}'s Portfolio`,
  description: `Full-stack Developer with 5+ years experience in Backend, DevOps & Cross-platform Development`,
  
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Full-stack Developer with 5+ years experience building web and mobile applications.
        Specialized in NestJS backend, React/Next.js frontend, Flutter mobile apps, and AWS infrastructure.
        Passionate about creating scalable, maintainable products that solve real-world problems.
      </>
    ),
  },

  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "Freelance",
        timeframe: "Nov 2568 - Present",
        role: "Full-stack Developer",
        achievements: [
          <>ออกแบบ UX/UI ด้วย Figma พร้อมวางสถาปัตยกรรมระบบและ database</>,
          <>พัฒนา Web และ Mobile Application ด้วย React (Next.js) และ Flutter</>,
          <>วาง CI/CD pipeline ด้วย GitLab CI ตั้งแต่ build จนถึง deploy บน AWS</>,
        ],
        images: [],
      },
      {
        company: "แมพพ้อยท์เอเซีย โลจิสติกส์ โซลูชั่นส์",
        timeframe: "Jul 2566 - Aug 2568",
        role: "Full-stack Developer",
        achievements: [
          <>ออกแบบ UX/UI ด้วย Figma และพัฒนา Mobile Application ด้วย Flutter และ React Native</>,
          <>พัฒนา Web Dashboard ด้วย React (Next.js) พร้อม integrate Google Maps API</>,
          <>ดูแล store policy และติดตามวิเคราะห์ผู้ใช้งานผ่าน Google Play Console</>,
        ],
        images: [],
      },
      {
        company: "สำนักเทคโนโลยีดิจิทัล มหาวิทยาลัยขอนแก่น",
        timeframe: "Apr 2565 - Jun 2565",
        role: "System Developer",
        achievements: [
          <>พัฒนาระบบจดจำป้ายทะเบียนรถด้วย Python แสดงผลแบบ real-time</>,
          <>เขียนโปรแกรมและติดตั้ง Raspberry Pi เพื่อควบคุมอุปกรณ์ฮาร์ดแวร์</>,
        ],
        images: [],
      },
    ],
  },

  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "มหาวิทยาลัยราชภัฏอุดรธานี",
        description: <>ปริญญาตรี วิศวกรรมคอมพิวเตอร์และการสื่อสาร (2562-2566)</>,
      },
      {
        name: "วิทยาลัยอาชีวศึกษาหนองคาย",
        description: <>ประกาศนียบัตรวิชาชีพชั้นสูง เทคโนโลยีสารสนเทศ (2560-2562)</>,
      },
    ],
  },

  technical: {
    display: true,
    title: "Technical Skills",
    skills: [
      {
        title: "Backend Development",
        description: <>NestJS, Express.js, Node.js, REST API Design, PostgreSQL, MongoDB</>,
        tags: [
          { name: "NestJS", icon: "nest" },
          { name: "Node.js", icon: "javascript" },
          { name: "PostgreSQL", icon: "database" },
        ],
        images: [],
      },
      {
        title: "Frontend Development",
        description: <>React, Next.js, TypeScript, Figma, CSS Modules, Responsive Design</>,
        tags: [
          { name: "React", icon: "react" },
          { name: "Next.js", icon: "javascript" },
          { name: "TypeScript", icon: "typescript" },
        ],
        images: [],
      },
      {
        title: "Mobile Development",
        description: <>Flutter, React Native (Expo), Dart, Cross-platform Development</>,
        tags: [
          { name: "Flutter", icon: "flutter" },
          { name: "Dart", icon: "dart" },
        ],
        images: [],
      },
      {
        title: "Cloud & DevOps",
        description: <>AWS (EC2, S3, Lambda), Docker, Terraform, GitLab CI/CD, Fastlane</>,
        tags: [
          { name: "AWS", icon: "aws" },
          { name: "Docker", icon: "docker" },
        ],
        images: [],
      },
    ],
  },
};

export { person, social, home };
