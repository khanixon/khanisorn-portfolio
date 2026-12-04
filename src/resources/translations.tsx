import React from "react";
import type { Locale } from "@/utils/i18n";
import { home, person, projects, blog, contact } from "./content";
import type { Home, Projects, Blog } from "@/types";

export interface UIStrings {
  viewAllProjects: string;
  searchProjects: string;
  all: string;
  featuredProjects: string;
  otherProjects: string;
  filteredProjectsTitle: string;
  projectsSuffix: string;
  loadMoreProjects: string;
  noProjectsFound: string;
  noProjectsFoundDescription: string;
  readCaseStudy: string;
  viewProject: string;
  relatedProjects: string;
  onThisPage: string;
  overview: string;
  openToWork: string;
  yearsExpLabel: string;
  projectsCountLabel: string;
  projectsPageSubtitle: string;
  filterPlatformLabel: string;
  filterRoleLabel: string;
  filterProjectTypeLabel: string;
  caseStudiesLabel: string;
  externalLinksLabel: string;
  toolsLabel: string;
  publishedAtLabel: string;
  updatedAtLabel: string;
  timeframeLabel: string;
  teamLabel: string;
  previousLabel: string;
  nextLabel: string;
  clearFilters: string;
  moreFiltersLabel: string;
  hideFiltersLabel: string;
  allPlatformsLabel: string;
  allRolesLabel: string;
  caseStudyTypes: Record<string, string>;
  moreProjectsTitle: string;
  moreProjectsDescription: string;
  contactForMoreCta: string;
  blogPageTitle: string;
  blogPageSubtitle: string;
  blogComingSoonTitle: string;
  blogComingSoonDescription: string;
  showcaseNavLabel: string;
  showcasePageTitle: string;
  showcasePageSubtitle: string;
  showcaseCaseStudyCta: string;
  backToHomeCta: string;
  contactPageTitle: string;
  contactPageSubtitle: string;
  contactAvailabilityTitle: string;
  contactAvailabilityDescription: string;
  contactDirectInfoTitle: string;
  contactEmailLabel: string;
  contactPhoneLabel: string;
  contactLocationLabel: string;
  contactLocationValue: string;
  contactTimezoneLabel: string;
  contactChannelsTitle: string;
  contactTopicsTitle: string;
  contactTopics: string[];
}

export function getLocalizedContent(locale: Locale): {
  person: typeof person;
  home: Home;
  projects: Projects;
  blog: Blog;
  contact: typeof contact;
  ui: UIStrings;
} {
  if (locale === "th") {
    const personTh = {
      ...person,
      firstName: "คณิศร",
      lastName: "จันทร์พรม",
      name: "คณิศร จันทร์พรม",
      address: "อ.เมือง จ.หนองคาย",
    };

    const contactTh = {
      ...contact,
      links: [
        {
          ...contact.links[0],
          name: "อีเมล",
        },
        {
          ...contact.links[1],
          description: "@leobeer003",
        },
        {
          ...contact.links[2],
          description: "Khanisorn Chanprom",
        },
      ],
    };

    return {
      person: personTh,
      home,
      projects,
      blog,
      contact: contactTh,
      ui: {
        viewAllProjects: "ดูโปรเจกต์ทั้งหมด",
        searchProjects: "ค้นหาโปรเจกต์",
        all: "ทั้งหมด",
        featuredProjects: "โปรเจกต์แนะนำ",
        otherProjects: "โปรเจกต์อื่นๆ",
        filteredProjectsTitle: "โปรเจกต์ที่พบ",
        projectsSuffix: "",
        loadMoreProjects: "โหลดโปรเจกต์เพิ่มเติม",
        noProjectsFound: "ไม่พบโปรเจกต์ที่ตรงกับเงื่อนไข",
        noProjectsFoundDescription:
          "ลองปรับเปลี่ยนคำค้นหาหรือตัวกรองใหม่อีกครั้ง หรือล้างเงื่อนไขเพื่อดูผลงานทั้งหมดที่มีบนเว็บไซต์ครับ",
        readCaseStudy: "อ่าน Case Study",
        viewProject: "ดูโปรเจกต์",
        relatedProjects: "โปรเจกต์ที่เกี่ยวข้อง",
        onThisPage: "สารบัญหน้านี้",
        overview: "ภาพรวม",
        openToWork: "พร้อมเริ่มงาน",
        yearsExpLabel: "ประสบการณ์ (ปี)",
        projectsCountLabel: "โปรเจกต์ทั้งหมด",
        projectsPageSubtitle:
          "รวมผลงานและ Case Study จากประสบการณ์การออกแบบและพัฒนาซอฟต์แวร์ในหลากหลายรูปแบบ ตั้งแต่แนวคิดการออกแบบ การวางโครงสร้างระบบ ไปจนถึงการพัฒนาใช้งานจริง",
        filterPlatformLabel: "แพลตฟอร์ม",
        filterRoleLabel: "สายงาน",
        filterProjectTypeLabel: "ประเภท",
        caseStudiesLabel: "กรณีศึกษา",
        externalLinksLabel: "ลิงก์ที่เกี่ยวข้อง",
        toolsLabel: "เครื่องมือและเทคโนโลยี",
        publishedAtLabel: "วันที่เผยแพร่",
        updatedAtLabel: "อัปเดตล่าสุด",
        timeframeLabel: "ระยะเวลา",
        teamLabel: "ทีม",
        previousLabel: "ก่อนหน้า",
        nextLabel: "ถัดไป",
        clearFilters: "ล้างตัวกรอง",
        moreFiltersLabel: "ตัวกรองเพิ่มเติม",
        hideFiltersLabel: "ซ่อนตัวกรอง",
        allPlatformsLabel: "ทุกแพลตฟอร์ม",
        allRolesLabel: "ทุกสายงาน",
        caseStudyTypes: {
          Overview: "ภาพรวม",
          "UX/UI Design": "ออกแบบ UX/UI",
          "Product Design": "ออกแบบผลิตภัณฑ์",
          "Frontend Development": "พัฒนาฝั่ง Frontend",
          "Backend Development": "พัฒนาฝั่ง Backend",
          Development: "การพัฒนา",
          "Mobile Development": "พัฒนาแอปมือถือ",
        },
        moreProjectsTitle: "ผลงานเพิ่มเติมอยู่ระหว่างจัดทำ",
        moreProjectsDescription:
          "ยังมีโครงการอื่นๆ ที่พัฒนาจริงและอยู่ระหว่างเรียบเรียงข้อมูล สามารถติดต่อสอบถามรายละเอียดเพิ่มเติมได้ครับ",
        contactForMoreCta: "ติดต่อสอบถาม",
        blogPageTitle: "บทความและบันทึกทางเทคนิค",
        blogPageSubtitle:
          "พื้นที่สำหรับแบ่งปันมุมมอง แนวคิดการทำงาน บันทึกประสบการณ์ และเรื่องราวต่างๆ ทั้งด้านการออกแบบ การพัฒนาซอฟต์แวร์ และเทคโนโลยี",
        blogComingSoonTitle: "กำลังเตรียมบทความ",
        blogComingSoonDescription:
          "พื้นที่นี้ตั้งใจทำไว้สำหรับเล่าเรื่องราวและแนวคิดเบื้องหลังการทำงาน หากเปิดให้อ่านเมื่อไหร่จะนำมาอัปเดตที่นี่ ระหว่างนี้แวะชมภาพรวมและโปรเจกต์ที่ทำไว้ก่อนได้เลยครับ",
        showcaseNavLabel: "ตัวอย่างงาน",
        showcasePageTitle: "ตัวอย่างงาน",
        showcasePageSubtitle:
          "รวมลิงก์ไปยังผลิตภัณฑ์ที่เปิดใช้งานจริง งานออกแบบ ต้นแบบอินเทอร์เฟซ และตัวอย่างระบบที่พัฒนาขึ้น เพื่อให้สามารถสำรวจภาพรวมและเข้าถึงการใช้งานจริงได้อย่างรวดเร็วโดยไม่ต้องอ่านรายละเอียดเชิงลึก",
        showcaseCaseStudyCta: "อ่าน Case Study",
        backToHomeCta: "กลับหน้าแรก",
        contactPageTitle: "ติดต่อและร่วมงาน",
        contactPageSubtitle:
          "หากท่านสนใจร่วมงาน สอบถามรายละเอียดโครงการ หรือหารือเกี่ยวกับการพัฒนาซอฟต์แวร์ สามารถติดต่อได้ผ่านช่องทางด้านล่างครับ",
        contactAvailabilityTitle: "สถานะการรับงาน",
        contactAvailabilityDescription:
          "เปิดรับโอกาสงานประจำ (Full-time) งานอิสระ (Freelance) และการเป็นที่ปรึกษาด้านสถาปัตยกรรมระบบทั้งแบบ Remote และ Onsite",
        contactDirectInfoTitle: "ข้อมูลติดต่อโดยตรง",
        contactEmailLabel: "อีเมล",
        contactPhoneLabel: "โทรศัพท์",
        contactLocationLabel: "ที่อยู่",
        contactLocationValue: "อ.เมือง จ.หนองคาย (รองรับงาน Remote)",
        contactTimezoneLabel: "เขตเวลา",
        contactChannelsTitle: "ช่องทางติดต่อ",
        contactTopicsTitle: "ขอบเขตงานที่สามารถพูดคุยได้",
        contactTopics: [
          "พัฒนาเว็บและแอปพลิเคชัน (Full-stack & Mobile)",
          "ออกแบบสถาปัตยกรรม Backend, API และฐานข้อมูล",
          "วางระบบ DevOps, Docker และ Cloud Infrastructure",
          "ออกแบบ UI/UX และจัดทำ Prototype",
        ],
      },
    };
  }

  // English version
  const homeEn: Home = {
    ...home,
    label: "About Me",
    title: `${person.name}'s Portfolio`,
    description: `Full-stack Developer with 4+ years of experience in Digital Products, Web/Mobile Apps & Cloud Infrastructure`,
    intro: {
      display: home.intro.display,
      title: "Introduction",
      description: (
        <>
          Full-stack Developer with 4+ years of experience building and shipping production-grade
          Digital Products across web and mobile platforms, including solutions for the Logistics
          and Automotive industries—focused on reliability, scalability, and business impact.
          <br />
          <br />
          I work across the full software lifecycle—from shaping UX/UI and building responsive web
          and mobile interfaces to architecting backend APIs, databases, and cloud
          infrastructure—ensuring every product is maintainable, resilient, and built to scale.
        </>
      ),
    },
    work: {
      display: home.work.display,
      title: "Work Experience",
      experiences: [
        {
          company: "Freelance",
          timeframe: "Nov 2025 - Present",
          role: "Full-stack Developer & UI/UX Designer",
          achievements: [
            <>Owned end-to-end project delivery from requirement gathering to production launch.</>,
            <>Designed intuitive UX/UI and component systems in Figma aligned with business goals.</>,
            <>Built cross-platform Web and Mobile apps using React (Next.js) and Flutter with a focus on code quality.</>,
            <>Architected relational databases and scalable backend services for small-to-medium systems.</>,
            <>Automated CI/CD pipelines with GitLab CI from build to cloud deployment on AWS.</>,
          ],
          images: [],
        },
        {
          company: "Mappointasia Logistics Solutions",
          timeframe: "Jul 2023 - Aug 2025",
          role: "Programmer (Full-stack Developer)",
          achievements: [
            <>Led UX/UI design in Figma and cross-platform Mobile App development (iOS / Android) using Flutter and React Native.</>,
            <>Built real-time Web Dashboards with React (Next.js) and Google Maps API for geospatial fleet tracking.</>,
            <>Contributed to key products including eZView Lite Mobile, eZView Route Planner, and DLD e-Tracking.</>,
            <>Managed app releases, store compliance, and user analytics on Google Play Console and App Store Connect.</>,
          ],
          images: [],
        },
        {
          company: "Office of Digital Technology, Khon Kaen University",
          timeframe: "Apr 2022 - Jun 2022",
          role: "IT Administrator Intern (System Developer)",
          achievements: [
            <>Designed and developed a License Plate Recognition system using Python.</>,
            <>Processed real-time gate entry/exit status displayed on LED boards.</>,
            <>Programmed and configured Raspberry Pi hardware integrated with internal network systems.</>,
          ],
          images: [],
        },
      ],
    },
    projects: {
      display: true,
      title: "Projects",
    },
    studies: {
      display: home.studies.display,
      title: "Education",
      institutions: [
        {
          name: "Udon Thani Rajabhat University",
          degree: "B.Eng. in Computer and Communication Engineering",
          timeframe: "2019 - 2023",
          description: (
            <>
              Focused on software engineering fundamentals, computer networks, and hardware/IoT
              integration through hands-on academic projects.
            </>
          ),
        },
        {
          name: "Nong Khai Vocational College",
          degree: "High Vocational Certificate in Information Technology",
          timeframe: "2017 - 2019",
          description: (
            <>
              Built a practical foundation in programming, relational databases, and web
              application development.
            </>
          ),
        },
      ],
    },
    technical: {
      display: home.technical.display,
      title: "Skills",
      skills: home.technical.skills,
    },
    softSkills: {
      display: Boolean(home.softSkills?.display),
      title: "Soft Skills",
      skills: [
        {
          title: "Self-Directed",
          description: <>Able to manage projects and make independent technical decisions end-to-end.</>,
        },
        {
          title: "Problem Solving",
          description: <>Analyze root causes and resolve complex issues systematically.</>,
        },
        {
          title: "Critical Thinking",
          description: <>Evaluate trade-offs and make decisions grounded in data and reasoning.</>,
        },
        {
          title: "Mentoring",
          description: <>Share knowledge and practical experience to level up the team.</>,
        },
        {
          title: "Adaptability",
          description: <>Adapt smoothly to changing requirements, stacks, and priorities.</>,
        },
        {
          title: "Growth Mindset",
          description: <>Continuously learn new tools and refine engineering craft.</>,
        },
      ],
    },
  };

  const personEn = {
    ...person,
    address: "Mueang Nong Khai, Thailand",
  };

  return {
    person: personEn,
    home: homeEn,
    projects: {
      ...projects,
      label: "Projects",
      title: `${person.name}'s Projects`,
    },
    blog: {
      ...blog,
      label: "Blog",
    },
    contact: {
      ...contact,
      label: "Contact",
    },
    ui: {
      viewAllProjects: "View all projects",
      searchProjects: "Search projects",
      all: "All",
      featuredProjects: "Featured Projects",
      otherProjects: "Other Projects",
      filteredProjectsTitle: "Filtered Projects",
      projectsSuffix: " Projects",
      loadMoreProjects: "Load more projects",
      noProjectsFound: "No projects found matching your criteria.",
      noProjectsFoundDescription:
        "Try adjusting your search keywords or filters, or reset to view all available projects.",
      readCaseStudy: "Read case study",
      viewProject: "View project",
      relatedProjects: "Related projects",
      onThisPage: "On this page",
      overview: "Overview",
      openToWork: "Open to work",
      yearsExpLabel: "Years Exp.",
      projectsCountLabel: "All Projects",
      projectsPageSubtitle:
        "A collection of selected works and case studies from my experience in designing and building software products, from initial concept and system architecture to production delivery.",
      filterPlatformLabel: "Platform",
      filterRoleLabel: "Discipline",
      filterProjectTypeLabel: "Type",
      caseStudiesLabel: "Case Studies",
      externalLinksLabel: "Links",
      toolsLabel: "Tools & Stack",
      publishedAtLabel: "Published",
      updatedAtLabel: "Updated",
      timeframeLabel: "Timeframe",
      teamLabel: "Team",
      previousLabel: "Previous",
      nextLabel: "Next",
      clearFilters: "Clear filters",
      moreFiltersLabel: "More filters",
      hideFiltersLabel: "Hide filters",
      allPlatformsLabel: "All Platforms",
      allRolesLabel: "All Disciplines",
      caseStudyTypes: {
        Overview: "Overview",
        "UX/UI Design": "UX/UI Design",
        "Product Design": "Product Design",
        "Frontend Development": "Frontend Development",
        "Backend Development": "Backend Development",
        Development: "Development",
        "Mobile Development": "Mobile Development",
      },
      moreProjectsTitle: "Additional Projects in Progress",
      moreProjectsDescription:
        "Several other production systems are currently being documented. Please feel free to reach out for further details.",
      contactForMoreCta: "Contact Me",
      blogPageTitle: "Tech Notes & Blog",
      blogPageSubtitle:
        "A space for sharing thoughts, lessons learned, design perspectives, and stories across software development and technology.",
      blogComingSoonTitle: "Articles Coming Soon",
      blogComingSoonDescription:
        "This space will soon share stories and ideas behind my work. In the meantime, feel free to explore my overview and projects.",
      showcaseNavLabel: "Showcase",
      showcasePageTitle: "Showcase",
      showcasePageSubtitle:
        "A curated directory of live products, interactive prototypes, design files, and shipped builds—providing quick access to explore real implementations without diving into full case studies.",
      showcaseCaseStudyCta: "Case Study",
      backToHomeCta: "Back to home",
      contactPageTitle: "Contact & Collaboration",
      contactPageSubtitle:
        "For career opportunities, project inquiries, or software development collaborations, please reach out via the channels below.",
      contactAvailabilityTitle: "Availability",
      contactAvailabilityDescription:
        "Open to full-time roles, freelance engagements, and system architecture consulting (Remote or Onsite).",
      contactDirectInfoTitle: "Direct Information",
      contactEmailLabel: "Email",
      contactPhoneLabel: "Phone",
      contactLocationLabel: "Location",
      contactLocationValue: "Nong Khai, Thailand (Remote / Relocation)",
      contactTimezoneLabel: "Timezone",
      contactChannelsTitle: "Connect Online",
      contactTopicsTitle: "Topics & Scope of Work",
      contactTopics: [
        "Full-stack Web & Cross-platform Mobile Development",
        "Backend Architecture, API & Database Design",
        "DevOps, Docker & Cloud Infrastructure",
        "UI/UX Design & Interactive Prototyping",
      ],
    },
  };
}
