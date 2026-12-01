import fs from "fs";
import path from "path";
import matter from "gray-matter";

type Team = {
  name: string;
  role: string;
  avatar: string;
  linkedIn: string;
};

type Metadata = {
  title: string;
  subtitle?: string;
  publishedAt: string;
  summary: string;
  thumbnail?: string;
  cover?: string;
  coverFullscreen?: string;
  image?: string;
  images: string[];
  tag?: string;
  team: Team[];
  link?: string;
  googlePlay?: string;
  appStore?: string;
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

function readMDXFile(filePath: string) {
  if (!fs.existsSync(filePath)) {
    notFound();
  }

  const rawContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(rawContent);

  const metadata: Metadata = {
    title: data.title || "",
    subtitle: data.subtitle || "",
    publishedAt: data.publishedAt,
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
