export type SlideType = "content" | "flow";

export interface ProjectBlock {
  heading?: string;
  text?: string;
  items?: string[];
  image?: string;
}

export interface ProjectSlide {
  title: string;
  subtitle?: string;
  type?: SlideType;
  blocks: ProjectBlock[];
}

export interface PortfolioProject {
  id: number;
  title: string;
  client: string | null;
  description: string;
  category: string;
  projectType: string;
  thumbnailURL: string;
  slides: ProjectSlide[];
  industry: string;
}
