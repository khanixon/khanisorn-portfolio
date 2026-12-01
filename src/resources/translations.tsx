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
  projectsSuffix: string;
  loadMoreProjects: string;
  noProjectsFound: string;
  readCaseStudy: string;
  viewProject: string;
  relatedProjects: string;
  onThisPage: string;
  overview: string;
}

export function getLocalizedContent(locale: Locale): {
  home: Home;
  projects: Projects;
  blog: Blog;
  contact: typeof contact;
  ui: UIStrings;
} {
  if (locale === "th") {
    return {
      home,
      projects,
      blog,
      contact,
      ui: {
        viewAllProjects: "ดูโปรเจกต์ทั้งหมด",
        searchProjects: "ค้นหาโปรเจกต์",
        all: "ทั้งหมด",
        featuredProjects: "โปรเจกต์แนะนำ",
        otherProjects: "โปรเจกต์อื่นๆ",
        projectsSuffix: "",
        loadMoreProjects: "โหลดโปรเจกต์เพิ่มเติม",
        noProjectsFound: "ไม่พบโปรเจกต์ที่ตรงกับเงื่อนไข",
        readCaseStudy: "อ่าน Case Study",
        viewProject: "ดูโปรเจกต์",
        relatedProjects: "โปรเจกต์ที่เกี่ยวข้อง",
        onThisPage: "สารบัญหน้านี้",
        overview: "ภาพรวม",
      },
    };
  }

  // English version
  const homeEn: Home = {
    ...home,
    label: "About Me",
    title: `${person.name}'s Portfolio`,
    description: `Full-stack Developer with 3+ years of experience in Backend, DevOps & Cross-platform Development`,
    intro: {
      display: home.intro.display,
      title: "Introduction",
      description: (
        <>
          Full-stack Developer with 3+ years of experience in the Logistics and Automotive
          industries, specializing in designing and building Web and Mobile Applications alongside
          Backend systems and Cloud Infrastructure. Focused on crafting digital products that solve
          real user problems through systematic analysis, design, and engineering.
          <br />
          <br />
          Self-directed across the entire product lifecycle—from requirement gathering and UX/UI
          design aligned with Design Systems, to Frontend/Backend engineering, CI/CD automation,
          and production/app-store releases. Strong emphasis on cross-functional communication,
          root-cause problem solving, and continuous learning.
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
          description: <>B.Eng. in Computer and Communication Engineering (2019 - 2023)</>,
        },
        {
          name: "Nong Khai Vocational College",
          description: <>High Vocational Certificate in Information Technology (2017 - 2019)</>,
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

  return {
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
      projectsSuffix: " Projects",
      loadMoreProjects: "Load more projects",
      noProjectsFound: "No projects found matching your criteria.",
      readCaseStudy: "Read case study",
      viewProject: "View project",
      relatedProjects: "Related projects",
      onThisPage: "On this page",
      overview: "Overview",
    },
  };
}
