import type { Blog, Gallery, Home, Newsletter, Person, Projects, Social } from "@/types";

const person: Person = {
  firstName: "Khanisorn",
  lastName: "Chanprom",
  name: `Khanisorn Chanprom`,
  role: "Full-stack Developer",
  avatar: "/images/avatar.jpg", // Make sure this image exists
  email: "leo.knitz@gmail.com",
  location: "Asia/Bangkok", // Valid IANA time zone
  languages: ["Thai", "English"],
  locale: "en",
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/khanixon", // Ensure this is correct
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://linkedin.com/in/khanisorn", // Update to actual linkedin if different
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
  description: `Full-stack Developer with 3+ years experience in Backend, DevOps & Cross-platform Development`,

  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false, // Turn off if you don't have a cal.com link yet
    link: "https://cal.com",
  },

  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Full-stack Developer ประสบการณ์กว่า 3 ปี ในอุตสาหกรรม Logistics และ Automotive
        เชี่ยวชาญการออกแบบและพัฒนา Web / Mobile Application พร้อมความสามารถด้าน Backend และการวางระบบ
        Infrastructure บน Cloud มีความเข้าใจในการสร้างผลิตภัณฑ์ดิจิทัลที่ตอบโจทย์ผู้ใช้งาน ผ่านการวิเคราะห์ ออกแบบ
        และพัฒนาอย่างเป็นระบบ
        <br />
        <br />
        สามารถทำงานและบริหารจัดการโปรเจกต์ได้ด้วยตนเอง (Self-Directed) ตั้งแต่การรับ requirement, ออกแบบ
        UX/UI ให้สอดคล้องกับ Design System, พัฒนาระบบ Frontend/Backend, ไปจนถึงกระบวนการ Deploy ขึ้น
        Production และ Store ต่างๆ นอกจากนี้ยังให้ความสำคัญกับการสื่อสารข้ามสายงาน (Cross-Functional
        Communication) การแก้ปัญหาที่ต้นเหตุ (Problem Solving) และมุ่งมั่นเรียนรู้เทคโนโลยีใหม่ๆ
        เพื่อยกระดับคุณภาพงานอย่างต่อเนื่อง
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
        role: "Full-stack Developer & UI/UX Designer",
        achievements: [
          <>รับผิดชอบการพัฒนาโปรเจกต์แบบ End-to-End ตั้งแต่การเก็บ Requirement จนถึงการส่งมอบงานให้ลูกค้า</>,
          <>
            ออกแบบส่วนติดต่อผู้ใช้ (UI) และประสบการณ์ใช้งาน (UX) ด้วย Figma ให้ตรงตามโจทย์ของธุรกิจและใช้งานง่าย
          </>,
          <>
            พัฒนา Web และ Mobile Application แบบ Cross-platform ด้วย React (Next.js) และ Flutter มุ่งเน้น
            Code Quality และลดบั๊กบน Production
          </>,
          <>ออกแบบสถาปัตยกรรมระบบ (System Architecture) และฐานข้อมูลขนาดเล็กถึงกลาง</>,
          <>
            วาง CI/CD Pipeline อย่างเป็นระบบด้วย GitLab CI ตั้งแต่กระบวนการ Build จนถึง Deploy สู่ Server บน
            AWS
          </>,
        ],
        images: [],
      },
      {
        company: "Mappointasia Logistics Solutions",
        timeframe: "Jul 2566 - Aug 2568",
        role: "Programmer (Full-stack Developer)",
        achievements: [
          <>
            รับหน้าที่หลักในการออกแบบ UX/UI ด้วย Figma และพัฒนา Mobile Application (iOS / Android) ด้วย
            Flutter และ React Native
          </>,
          <>
            พัฒนา Web Dashboard ควบคุมระบบด้วย React (Next.js) พร้อม Integrate เข้ากับ Google Maps API
            เพื่อแสดงข้อมูลยานพาหนะและพิกัดเชิงพื้นที่แบบ Real-time
          </>,
          <>มีส่วนร่วมในโปรเจกต์สำคัญ เช่น eZView Lite Mobile, eZView Route Planner และ DLD e-Tracking</>,
          <>
            ดูแลการ Deploy แอปพลิเคชัน จัดการ Store Policy และติดตามวิเคราะห์ข้อมูลผู้ใช้งานผ่าน Google Play
            Console และ App Store Connect
          </>,
        ],
        images: [],
      },
      {
        company: "สำนักเทคโนโลยีดิจิทัล มหาวิทยาลัยขอนแก่น",
        timeframe: "Apr 2565 - Jun 2565",
        role: "IT Administrator Intern (System Developer)",
        achievements: [
          <>ออกแบบและพัฒนาระบบจดจำป้ายทะเบียนรถ (License Plate Recognition) ด้วยภาษา Python</>,
          <>ประมวลผลข้อมูลและแสดงผลสถานะการเข้าออกผ่านหน้าจอ LED Board แบบ Real-time</>,
          <>เขียนโปรแกรมและตั้งค่าอุปกรณ์ Raspberry Pi เพื่อควบคุม Hardware ภายในระบบเครือข่ายของหน่วยงาน</>,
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
        description: <>ปริญญาตรี วิศวกรรมคอมพิวเตอร์และการสื่อสาร (2562 - 2566)</>,
      },
      {
        name: "วิทยาลัยอาชีวศึกษาหนองคาย",
        description: <>ประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.) สาขาเทคโนโลยีสารสนเทศ (2560 - 2562)</>,
      },
    ],
  },

  technical: {
    display: true,
    title: "Skills Inventory",
    skills: [
      {
        title: "Web & Mobile Development",
        description: (
          <>
            พัฒนาแอปพลิเคชัน Frontend ได้อย่างครบวงจร ทั้ง Mobile (Cross-platform) และ Web Application
            โดยใช้เทคโนโลยี Next.js, React, Flutter, React Native, TypeScript และ Dart
          </>
        ),
        tags: [
          { name: "Next.js", icon: "nextjs" },
          { name: "TypeScript", icon: "javascript" },
        ],
        images: [],
      },
      {
        title: "Backend & Database",
        description: (
          <>
            ออกแบบฐานข้อมูลและ API รวมไปถึงการ Refactor โค้ดให้มีประสิทธิภาพและดูแลรักษาง่าย ด้วย NestJS,
            Node.js, Go, Python, PostgreSQL, MongoDB, Redis และ Elasticsearch
          </>
        ),
        tags: [{ name: "NestJS", icon: "javascript" }],
        images: [],
      },
      {
        title: "DevOps & Cloud Infrastructure",
        description: (
          <>
            เชี่ยวชาญเครื่องมือ CI/CD และการจัดการ Cloud Infrastructure พื้นฐาน รวมถึงการปล่อยแอปขึ้น Store
            อย่างครบวงจรด้วย AWS, Docker, Terraform, GitLab CI/CD, Fastlane และ Nginx
          </>
        ),
        tags: [{ name: "Docker", icon: "document" }],
        images: [],
      },
      {
        title: "UX/UI Design & Testing",
        description: (
          <>
            ออกแบบ UI/UX ให้สอดคล้องกับ Requirement และ Design System ด้วย Figma, Adobe Illustrator
            พร้อมการทดสอบระบบด้วย Jest, Playwright และ Postman
          </>
        ),
        tags: [],
        images: [],
      },
    ],
  },
};

const projects: Projects = {
  path: "/projects",
  label: "Projects",
  title: `Khanisorn's Projects`,
  description: `Projects and case studies by ${person.name}`,
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Tech Notes & Blog",
  description: `Articles and notes by ${person.name}`,
};

const contact = {
  path: "/contact",
  label: "Contact",
  title: `Connect with ${person.name}`,
  description: `Links and contact info for ${person.name}`,
  links: [
    {
      name: "Email Me",
      description: "leo.knitz@gmail.com",
      link: "mailto:leo.knitz@gmail.com",
      icon: "email",
    },
    {
      name: "LinkedIn",
      description: "Connect professionally",
      link: "https://linkedin.com/in/khanisorn",
      icon: "linkedin",
    },
    {
      name: "GitHub",
      description: "View my open-source work",
      link: "https://github.com/khanixon",
      icon: "github",
    },
  ],
};

export { blog, contact, home, newsletter, person, projects, social };
