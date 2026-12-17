import { m } from "$lib/paraglide/messages";
import { getLocale } from "$lib/paraglide/runtime";

export const siteUrl = "https://www.rafaelssurei.com.br";

type Message = () => string;

export type SocialIcon = "terminal" | "briefcase" | "globe" | "mail";

export type SocialLink = {
  label: string;
  href: string;
  handle: string;
  icon: SocialIcon;
};

export type Profile = {
  name: string;
  initials: string;
  role: string;
  headline: string;
  location: string;
  email: string;
  photo: string;
  bio: string;
  resumeHref: string;
  socials: SocialLink[];
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectEntry = {
  slug: string;
  title: string;
  meta: string;
  summary: string;
  highlights: string[];
  tags: string[];
  coverImage?: string;
  background: string;
  links: ProjectLink[];
  featured: boolean;
};

export type NavPage = {
  href: string;
  label: string;
  index: number;
};

const profileSeed = {
  name: "Rafael Souza",
  initials: "RS",
  email: "rafaelss.dev@gmail.com",
  photo: "/profile/portrait.jpeg",
  resume: {
    "pt-BR": "/cv/Rafael-Souza-Curriculo-PT.pdf",
    en: "/cv/Rafael-Souza-Resume-EN.pdf",
  },
  socials: [
    {
      label: m.app_social_linkedin_label,
      href: "https://www.linkedin.com/in/rafael-ss-dev/",
      handle: "/in/rafael-ss-dev",
      icon: "briefcase" as const,
    },
    {
      label: m.app_social_github_personal_label,
      href: "https://github.com/rafael-urei",
      handle: "@rafael-urei",
      icon: "terminal" as const,
    },
    {
      label: m.app_social_email_label,
      href: "mailto:rafaelss.dev@gmail.com",
      handle: "rafaelss.dev@gmail.com",
      icon: "mail" as const,
    },
  ],
};

const navPageSeed = [
  { href: "/", label: m.app_nav_home, index: 0 },
  { href: "/projects", label: m.app_nav_projects, index: 1 },
];

type ProjectSeed = {
  slug: string;
  title: Message | string;
  year: Message;
  role?: Message;
  kind: Message;
  summary: Message;
  highlights?: Message[];
  tags: Message[];
  coverImage?: string;
  background?: string;
  links?: { label: Message; href: string }[];
  featured?: boolean;
};

const projectSeed: ProjectSeed[] = [
  {
    slug: "atendo",
    title: "Atendo",
    year: m.app_project_year_2024_2026,
    role: m.app_role_frontend_engineer,
    kind: m.app_project_kind_product,
    summary: m.app_project_atendo_summary,
    highlights: [
      m.app_project_atendo_highlight_chatbot,
      m.app_project_atendo_highlight_automations,
      m.app_project_atendo_highlight_ai,
      m.app_project_atendo_highlight_chat,
      m.app_project_atendo_highlight_design_system,
      m.app_project_atendo_highlight_mobile,
      m.app_project_atendo_highlight_crm,
    ],
    tags: [
      m.app_tag_sveltekit,
      m.app_tag_svelte_5,
      m.app_tag_typescript,
      m.app_tag_react_native,
      m.app_tag_expo,
      m.app_tag_tailwind_css,
      m.app_tag_design_system,
      m.app_tag_ai,
      m.app_tag_websocket,
    ],
    coverImage: "/projects/atendo.svg",
    background: "#ffffff",
    links: [
      { label: m.app_project_atendo_link_site, href: "https://www.atendo.com/" },
      { label: m.app_project_atendo_link_cloud, href: "https://atendo.cloud/" },
    ],
    featured: true,
  },
  {
    slug: "commin",
    title: "Commin",
    year: m.app_project_year_2025,
    role: m.app_role_frontend_engineer,
    kind: m.app_project_kind_client,
    summary: m.app_project_commin_summary,
    tags: [
      m.app_tag_sveltekit,
      m.app_tag_svelte_5,
      m.app_tag_pwa,
      m.app_tag_mobile_first,
      m.app_tag_gamification,
      m.app_tag_admin_panel,
      m.app_tag_tailwind_css,
    ],
    coverImage: "/projects/commin.svg",
    background: "#0866ff",
  },
  {
    slug: "loreal",
    title: "L’Oréal GDE",
    year: m.app_project_year_2025,
    role: m.app_role_frontend_engineer,
    kind: m.app_project_kind_client,
    summary: m.app_project_loreal_summary,
    tags: [
      m.app_tag_svelte_5,
      m.app_tag_pwa,
      m.app_tag_mobile_first,
      m.app_tag_offline,
      m.app_tag_microlearning,
      m.app_tag_tailwind_css,
    ],
    coverImage: "/projects/loreal.svg",
    background: "#ffffff",
  },
];

const experimentSeed: ProjectSeed[] = [
  {
    slug: "sveltekit-islands-benchmark",
    title: m.app_project_islands_title,
    year: m.app_project_year_2026,
    kind: m.app_project_kind_experiment,
    summary: m.app_project_islands_summary,
    tags: [m.app_tag_sveltekit, m.app_tag_performance, m.app_tag_lighthouse],
    links: [
      {
        label: m.app_project_link_github,
        href: "https://github.com/rafael-urei/sveltekit-islands-benchmark",
      },
    ],
  },
];

function toEntry(project: ProjectSeed): ProjectEntry {
  const meta = [project.year, project.role, project.kind]
    .filter((part): part is Message => Boolean(part))
    .map((part) => part())
    .join(" · ");

  return {
    slug: project.slug,
    title:
      typeof project.title === "string" ? project.title : project.title(),
    meta,
    summary: project.summary(),
    highlights: (project.highlights ?? []).map((highlight) => highlight()),
    tags: project.tags.map((tag) => tag()),
    coverImage: project.coverImage,
    background: project.background ?? "transparent",
    links: (project.links ?? []).map((link) => ({
      label: link.label(),
      href: link.href,
    })),
    featured: project.featured ?? false,
  };
}

export function getProfile(): Profile {
  const locale = getLocale();

  return {
    name: profileSeed.name,
    initials: profileSeed.initials,
    role: m.app_profile_role(),
    headline: m.app_profile_headline(),
    location: m.app_profile_location(),
    email: profileSeed.email,
    photo: profileSeed.photo,
    bio: m.app_profile_bio(),
    resumeHref: profileSeed.resume[locale] ?? profileSeed.resume["pt-BR"],
    socials: profileSeed.socials.map((social) => ({
      label: social.label(),
      href: social.href,
      handle: social.handle,
      icon: social.icon,
    })),
  };
}

export function getNavPages(): NavPage[] {
  return navPageSeed.map((page) => ({
    href: page.href,
    label: page.label(),
    index: page.index,
  }));
}

export function getProjects(): ProjectEntry[] {
  return projectSeed.map(toEntry);
}

export function getExperiments(): ProjectEntry[] {
  return experimentSeed.map(toEntry);
}

const pageIndex = new Map(navPageSeed.map((page) => [page.href, page.index]));

export function getPageIndex(pathname: string) {
  return pageIndex.get(pathname) ?? 0;
}

export function getSiblingHref(pathname: string, direction: -1 | 1) {
  const current = getPageIndex(pathname);
  return navPageSeed.find((page) => page.index === current + direction)?.href;
}
