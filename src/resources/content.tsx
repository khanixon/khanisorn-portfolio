import type { Blog, Gallery, Home, Newsletter, Person, Projects, Social } from "@/types";

const person: Person = {
  firstName: "Khanisorn",
  lastName: "Chanprom",
  name: `Khanisorn Chanprom`,
  role: "Full-stack Developer",
  roles: [
    "UI/UX Designer",
    "Graphic Designer",
    "Mobile Developer",
    "DevOps & Cloud",
    "AI Workflow Builder",
  ],
  avatar: "/images/avatar.jpg", // Make sure this image exists
  email: "khanixon@gmail.com",
  phone: "063-516-7320",
  website: "https://khanisorn.me",
  address: "อ.เมือง จ.หนองคาย",
  location: "Asia/Bangkok", // Valid IANA time zone
  locale: "en",
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  {
    name: "LINE",
    icon: "line",
    link: "https://line.me/ti/p/~leobeer003",
    essential: true,
  },
  {
    name: "Facebook",
    icon: "facebook",
    link: "https://web.facebook.com/khanisorn2104/",
    essential: true,
  },
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/khanixon",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://linkedin.com/in/khanisorn-chanprom-6407271a2",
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
  label: "เกี่ยวกับฉัน",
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
    title: "แนะนำตัว",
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
    title: "ประสบการณ์ทำงาน",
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
    title: "การศึกษา",
    institutions: [
      {
        name: "มหาวิทยาลัยราชภัฏอุดรธานี",
        description: <>วิศวกรรมศาสตรบัณฑิต สาขาวิชาวิศวกรรมคอมพิวเตอร์และการสื่อสาร (2562 - 2566)</>,
      },
      {
        name: "วิทยาลัยอาชีวศึกษาหนองคาย",
        description: <>ประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.) สาขาเทคโนโลยีสารสนเทศ (2560 - 2562)</>,
      },
    ],
  },

  projects: {
    display: true,
    title: "โปรเจกต์",
  },

  technical: {
    display: true,
    title: "ทักษะ",
    skills: [
      {
        title: "Programming",
        tags: [
          { name: "JavaScript / TypeScript", icon: "typescript" },
          { name: "Dart" },
          { name: "C#" },
          { name: "Go" },
          { name: "Python" },
        ],
        images: [],
      },
      {
        title: "Framework",
        tags: [
          { name: "React (Next.js)", icon: "nextjs" },
          { name: "React Native (Expo)", icon: "react" },
          { name: "Flutter", icon: "flutter" },
          { name: "NestJS", icon: "nestjs" },
          { name: "Express.js" },
        ],
        images: [],
      },
      {
        title: "Database",
        tags: [
          { name: "PostgreSQL", icon: "postgresql" },
          { name: "MongoDB" },
          { name: "Redis" },
        ],
        images: [],
      },
      {
        title: "Infrastructure & DevOps",
        tags: [
          { name: "Docker", icon: "docker" },
          { name: "AWS" },
          { name: "Firebase" },
          { name: "GitLab CI/CD" },
          { name: "Fastlane" },
        ],
        images: [],
      },
      {
        title: "Design",
        tags: [
          { name: "Figma", icon: "figma" },
          { name: "Affinity Designer" },
          { name: "Adobe Illustrator" },
        ],
        images: [],
      },
      {
        title: "Testing & Project Management",
        tags: [
          { name: "Jest / Vitest" },
          { name: "Postman" },
          { name: "Playwright" },
          { name: "Storybook" },
          { name: "Jira" },
          { name: "Asana" },
          { name: "Slack" },
        ],
        images: [],
      },
      {
        title: "AI & Agentic Workflows",
        tags: [
          { name: "OpenClaw", icon: "sparkles" },
          { name: "Hermes Agent", icon: "sparkles" },
        ],
        images: [],
      },
    ],
  },

  softSkills: {
    display: true,
    title: "ทักษะการทำงาน",
    skills: [
      {
        title: "Self-Directed",
        description: <>สามารถบริหารจัดการงานและตัดสินใจได้ด้วยตนเอง</>,
      },
      {
        title: "Problem Solving",
        description: <>วิเคราะห์และแก้ไขปัญหาได้อย่างเป็นระบบ</>,
      },
      {
        title: "Critical Thinking",
        description: <>ประเมินและตัดสินใจบนพื้นฐานของข้อมูลและเหตุผล</>,
      },
      {
        title: "Mentoring",
        description: <>แบ่งปันความรู้และประสบการณ์เพื่อพัฒนาทีม</>,
      },
      {
        title: "Adaptability",
        description: <>รับมือกับการเปลี่ยนแปลงได้อย่างยืดหยุ่น</>,
      },
      {
        title: "Growth Mindset",
        description: <>มุ่งพัฒนาตนเองและเรียนรู้สิ่งใหม่อย่างต่อเนื่อง</>,
      },
    ],
  },
};

const projects: Projects = {
  path: "/projects",
  label: "โปรเจกต์",
  title: `โปรเจกต์ทั้งหมด`,
  description: `Projects and case studies by ${person.name}`,
};

const blog: Blog = {
  path: "/blog",
  label: "บทความ",
  title: "Tech Notes & Blog",
  description: `Articles and notes by ${person.name}`,
};

const contact = {
  path: "/contact",
  label: "ติดต่อ",
  title: `Connect with ${person.name}`,
  description: `Links and contact info for ${person.name}`,
  links: [
    {
      name: "Email Me",
      description: "khanixon@gmail.com",
      link: "mailto:khanixon@gmail.com",
      icon: "email",
    },
    {
      name: "LINE",
      description: "@leobeer003",
      link: "https://line.me/ti/p/~leobeer003",
      icon: "line",
    },
    {
      name: "Facebook",
      description: "Khanisorn Chanprom",
      link: "https://web.facebook.com/khanisorn2104/",
      icon: "facebook",
    },
  ],
};

export { blog, contact, home, newsletter, person, projects, social };
