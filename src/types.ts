export interface Project {
  id: string;
  title: string;
  englishTitle: string;
  type: string;
  year: string;
  description: string;
  englishDescription: string;
  techStack: string[];
  concept: string;
  englishConcept: string;
  image: string;
  bgColor: string;
  neonColor: string;
  link?: string;
}

export interface ManifestoParagraph {
  chinese: string;
  english: string;
}

export interface OracleQuery {
  keywords: string[];
  theme: string;
}

export interface OracleResponse {
  conceptName: string;
  conceptEnglishName: string;
  manifesto: string;
  technicalArchitecture: string[];
  acidVisualPrompt: string;
}
