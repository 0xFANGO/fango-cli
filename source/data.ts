export interface Experience {
  company: string;
  location: string;
  title: string;
  from: string;
  to: string;
}

export interface Project {
  name: string;
  description: string;
  href: string;
}

export interface Link {
  label: string;
  href: string;
  display: string;
}

export const profile = {
  name: "Fango",
  fullName: { first: "Fangge", last: "Zhao" },
  title: "Solo Builder & AI Engineer",
  tagline: "Building ListenHub — turn anything into podcasts, speech & video.",
};

export const experiences: Experience[] = [
  {
    company: "MarsWave AI",
    location: "Beijing",
    title: "Full Stack Engineer",
    from: "2025",
    to: "Present",
  },
  {
    company: "TikTok",
    location: "Beijing",
    title: "Sr. Frontend Engineer",
    from: "2024",
    to: "2025",
  },
  {
    company: "DiDi",
    location: "Beijing",
    title: "Sr. Frontend Engineer",
    from: "2021",
    to: "2023",
  },
  {
    company: "SF Express",
    location: "Beijing",
    title: "Frontend Engineer",
    from: "2018",
    to: "2021",
  },
];

export const projects: Project[] = [
  {
    name: "ListenHub",
    description: "AI podcast platform",
    href: "https://listenhub.ai",
  },
  {
    name: "LH Skills",
    description: "AI skills for Claude Code",
    href: "https://github.com/marswaveai/skills",
  },
  {
    name: "LH CLI",
    description: "Command-line interface for ListenHub",
    href: "https://github.com/marswaveai/listenhub-cli",
  },
  {
    name: "LH SDK",
    description: "JavaScript SDK For ListenHub",
    href: "https://github.com/marswaveai/listenhub-sdk",
  },
  {
    name: "fango-cli",
    description: "This terminal card",
    href: "https://github.com/0xFANGO/fango-cli",
  },
];

export const education = {
  school: "Beijing Univ. of Posts & Telecom",
  degree: "B.S.",
  from: "2014",
  to: "2018",
};

export const musicUrl =
  "https://archive.org/download/f7db6af68ab12dfa9894e8f6fff5e370954f6395457a5c5c00b45874a49138ec9a4b3f145fcc5e88/Super%20Mario%20Bros%20Owld.mp3";

export const links: Link[] = [
  { label: "ListenHub", href: "https://listenhub.ai", display: "listenhub.ai" },
  {
    label: "LH Skills",
    href: "https://github.com/marswaveai/skills",
    display: "github.com/marswaveai/skills",
  },
  {
    label: "LH CLI",
    href: "https://github.com/marswaveai/listenhub-cli",
    display: "github.com/marswaveai/listenhub-cli",
  },
  {
    label: "LH SDK",
    href: "https://github.com/marswaveai/listenhub-sdk",
    display: "github.com/marswaveai/listenhub-sdk",
  },
  {
    label: "GitHub",
    href: "https://github.com/0xFANGO",
    display: "github.com/0xFANGO",
  },
  {
    label: "Email",
    href: "mailto:silencerichard@163.com",
    display: "silencerichard@163.com",
  },
  { label: "Website", href: "https://fango.blog", display: "fango.blog" },
];
