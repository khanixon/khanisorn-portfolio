import fs from "fs";
import path from "path";
import matter from "gray-matter";

type Team = {
  name: string;
  role: string;
  avatar: string;
  linkedIn: string;
};

type TeamItem = string | Team;

type Metadata = {
  title: string;
  project?: string;
  subtitle?: string;
  project_type?: string;
  case_study_type?: string;
  publishedAt: string;
  updatedAt?: string;
  timeframe?: string;
  summary: string;
  thumbnail?: string;
  cover?: string;
  coverFullscreen?: string;
  image?: string;
  images: string[];
  tag?: string;
  team: TeamItem[];
  link?: string;
  googlePlay?: string;
  appStore?: string;
  links?: { label: string; url: string }[];
  internal_links?: { label: string; url: string }[];
  external_links?: { label: string; url: string }[];
  platforms?: string[];
  tools?: string[];
  roles?: string[];
  featured?: boolean;
  parent?: string;
  order?: number;
};


import { notFound } from "next/navigation";

function getMDXFiles(dir: string) {
  if (!fs.existsSync(dir)) {
    notFound();
  }

  return fs.readdirSync(dir).filter((file) => path.extname(file) === ".mdx");
}

function parseLinks(rawLinks: unknown): { label: string; url: string }[] {
  if (!Array.isArray(rawLinks)) return [];
  return rawLinks
    .map((item) => {
      if (typeof item === "string") {
        const match = item.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (match) return { label: match[1].trim(), url: match[2].trim() };
      } else if (item && typeof item === "object" && "label" in item && "url" in item) {
        return {
          label: String((item as { label: unknown }).label),
          url: String((item as { url: unknown }).url),
        };
      }
      return null;
    })
    .filter((x): x is { label: string; url: string } => Boolean(x));
}

function readMDXFile(filePath: string) {
  if (!fs.existsSync(filePath)) {
    notFound();
  }

  const rawContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(rawContent);

  const parsedLinks = parseLinks(data.links);
  const parsedExternalLinks = parseLinks(data.external_links);
  const externalLinks = parsedExternalLinks.length > 0 ? parsedExternalLinks : [...parsedLinks];
  if (externalLinks.length === 0) {
    if (data.link) externalLinks.push({ label: "View project", url: data.link });
    if (data.googlePlay) externalLinks.push({ label: "Google Play", url: data.googlePlay });
    if (data.appStore) externalLinks.push({ label: "App Store", url: data.appStore });
  }
  const internalLinks = parseLinks(data.internal_links);

  const metadata: Metadata = {
    title: data.title || "",
    project: data.project || "",
    subtitle: data.subtitle || "",
    project_type: data.project_type || "",
    case_study_type: data.case_study_type || "",
    publishedAt: data.publishedAt,
    updatedAt: data.updatedAt || "",
    timeframe: data.timeframe || data.duration || data.timeline_weeks || data.timeline || "",
    summary: data.summary || "",
    thumbnail: data.thumbnail || "",
    cover: data.cover || "",
    coverFullscreen: data.coverFullscreen || "",
    image: data.image || "",
    images: data.images || [],
    tag: data.tag || "",
    team: data.team || [],
    link: data.link || "",
    googlePlay: data.googlePlay || "",
    appStore: data.appStore || "",
    links: externalLinks,
    internal_links: internalLinks,
    external_links: externalLinks,
    platforms: Array.isArray(data.platforms) ? data.platforms : [],
    tools: Array.isArray(data.tools) ? data.tools : [],
    roles: Array.isArray(data.roles) ? data.roles : [],
    featured: data.featured === true,
    parent: data.parent,
    order: data.order,
  };

  return { metadata, content };
}

function getMDXData(dir: string) {
  const mdxFiles = getMDXFiles(dir);
  return mdxFiles.map((file) => {
    const { metadata, content } = readMDXFile(path.join(dir, file));
    const slug = path.basename(file, path.extname(file));

    return {
      metadata,
      slug,
      content,
    };
  });
}

export function getPosts(customPath = ["", "", "", ""]) {
  const postsDir = path.join(process.cwd(), ...customPath);
  if (
    customPath.join("/") === "src/app/projects/posts" &&
    fs.existsSync(path.join(postsDir, "th"))
  ) {
    return getMDXData(path.join(postsDir, "th"));
  }
  return getMDXData(postsDir);
}

export function getLocalizedProjects(locale: "th" | "en" = "th") {
  const baseDir = path.join(process.cwd(), "src", "app", "projects", "posts");
  const thDir = path.join(baseDir, "th");
  const localeDir = path.join(baseDir, locale);

  if (locale === "th" || !fs.existsSync(localeDir)) {
    return getMDXData(thDir);
  }

  const thPosts = getMDXData(thDir);
  const enPosts = getMDXData(localeDir);
  const enMap = new Map(enPosts.map((p) => [p.slug, p]));

  return thPosts.map((thPost) => enMap.get(thPost.slug) || thPost);
}
