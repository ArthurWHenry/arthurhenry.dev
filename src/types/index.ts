export type AboutLinkProps = {
  href: string;
  text: string;
};

export type ProjectProps = {
  name: string;
  inactive: boolean;
  link: string;
  about: string;
  uses: string[];
  year: number;
  /** Shown on the card instead of "active" while the project isn't live yet. */
  inProgress?: boolean;
  /** Older work, listed in one compact "Earlier" list on the projects page. */
  earlier?: boolean;
};

export type ExperienceProps = {
  company: string;
  role: string;
  team?: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
  uses: string[];
};

export type RecommendationProps = {
  body: string[];
  name: string;
  title: string;
};
