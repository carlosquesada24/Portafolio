export type SlideType = "content" | "flow";

export interface ProjectBlock {
  heading?: string;
  paragraphList: string[];
  items?: string[];
  images: string[];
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
