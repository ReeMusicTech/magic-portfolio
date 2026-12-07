import { About, Blog, Home, Playlist, Newsletter, Person, Social, Work } from "@/types";

export type PlaylistPage = {
  /** Shows the "draft" notice on /playlist while the intro is pending review */
  draft?: boolean;
  intro: string;
  supportTitle: string;
  supportDescription: string;
  supportThanks: string;
};

export type SiteContent = {
  person: Person;
  social: Social;
  newsletter: Newsletter;
  home: Home;
  about: About;
  blog: Blog;
  playlist: Playlist;
  playlistPage: PlaylistPage;
  work: Work;
};

/** Data that does not change between languages */
export const basePerson = {
  firstName: "Ricardo",
  lastName: "Aya",
  name: "Ricardo Aya",
  avatar: "/images/avatar.jpg",
  email: "ricardo.aya@bido.app",
  location: "America/Mexico_City", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
} as const;

export const socialLinks = {
  github: "https://github.com/ReeMusicTech",
  linkedin: "https://www.linkedin.com/in/ricardo-aya-47715520/",
  whatsapp: "https://wa.me/573002155611",
  email: `mailto:${basePerson.email}`,
};

export const calendarLink = "https://meetings.hubspot.com/ricardo-aya1";

export const featuredHref = "/work/building-bido-a-blanket-music-licensing-platform";

export const projectImages = {
  bido: "/images/projects/project-01/cover-01.jpg",
  figma1: "/images/projects/project-01/cover-02.jpg",
  figma2: "/images/projects/project-01/cover-03.jpg",
  next: "/images/projects/project-01/cover-04.jpg",
  troly: "/images/projects/project-02/troly-home.webp",
};

// TODO(Ricardo): cambia esta URL si hay una página específica de Bido para estas programaciones
export const bidoUrl = "https://bido.app";
