const en = {
  nav: {
    home: "Home",
    language: "Language",
    switchTheme: (mode: "light" | "dark") => `Switch to ${mode} mode`,
  },
  home: {
    latestFromBlog: "Latest from the blog",
  },
  about: {
    scheduleCall: "Schedule a call",
  },
  blog: {
    earlierPosts: "Earlier posts",
    recentPosts: "Recent posts",
    onThisPage: "On this page",
    thumbnailOf: "Thumbnail of",
  },
  work: {
    projects: "Projects",
    relatedProjects: "Related projects",
    readCaseStudy: "Read case study",
    viewProject: "View project",
  },
  playlist: {
    recentPlaylists: "Other programs",
    draftNotice: "Draft: this text is pending review.",
    businessType: "For",
    mood: "Mood",
    viewProgram: "View program",
    playerTitle: "Listen to this program on Bido",
    playerPlaceholder:
      "The Bido player for this program will appear here. In the meantime, you can open it directly on Bido.",
    openInBido: "Open Bido",
  },
  newsletter: {
    donateNow: "Donate Now",
    invalidEmail: "Please enter a valid email address.",
  },
  ads: {
    label: "Advertisement",
  },
  footer: {
    privacy: "Privacy",
    lastUpdated: "Last updated",
    playWith: "Play the music with",
  },
  notFound: {
    title: "Page Not Found",
    description: "The page you are looking for does not exist.",
  },
  routeGuard: {
    protected: "This page is password protected",
    password: "Password",
    submit: "Submit",
    incorrect: "Incorrect password",
  },
  headingLink: {
    copy: "Copy",
    copied: "Link copied to clipboard.",
    failed: "Failed to copy link.",
  },
  date: {
    today: "Today",
    yearsAgo: (n: number) => `${n}y ago`,
    monthsAgo: (n: number) => `${n}mo ago`,
    daysAgo: (n: number) => `${n}d ago`,
  },
};

export type Dictionary = typeof en;

export default en;
