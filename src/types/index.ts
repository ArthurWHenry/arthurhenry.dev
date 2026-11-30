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
};

export type RecommendationProps = {
  body: string[];
  name: string;
  title: string;
};

