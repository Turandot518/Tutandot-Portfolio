export interface ProjectElement {
  id: string;
  type: "text" | "image";
  contentCn: string;
  contentEn: string;
  imageSrc?: string;
  layout?: "full" | "half" | "centered"; // sizing/position control
}

export interface Project {
  id: string;
  title: string;
  englishTitle: string;
  type: string;
  category?: string; // e.g. "交互设计", "空间设计", "平面设计", "视频剪辑", "新媒体运营"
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
  elements?: ProjectElement[]; // support multiple text & images placed freely
}

export interface ManifestoParagraph {
  chinese: string;
  english: string;
}

export interface ModuleSection {
  id: string;
  title: string;
  description: string;
}

export interface AboutData {
  name: string;
  englishName: string;
  title: string;
  subtitle: string;
  avatar: string;
  bio: string;
  manifestos: ManifestoParagraph[];
  modules: ModuleSection[];
}

export interface EducationItem {
  id: string;
  school: string;
  schoolEn: string;
  major: string;
  majorEn: string;
  degree: string;
  degreeEn: string;
  years: string;
  details: string;
  detailsEn?: string;
}

export interface WorkItem {
  id: string;
  company: string;
  companyEn: string;
  role: string;
  roleEn: string;
  years: string;
  points: string[];
  pointsEn?: string[];
}

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  level: number; // 0 to 100
}

export interface AwardItem {
  id: string;
  title: string;
  titleEn?: string;
  year: string;
  details?: string;
  detailsEn?: string;
}

export interface ResumeData {
  education: EducationItem[];
  work: WorkItem[];
  skills: SkillItem[];
  awards: AwardItem[];
}

export interface ContactData {
  email: string;
  phone: string;
  wechat: string;
  github: string;
  instagram?: string;
}

export interface PortfolioData {
  about: AboutData;
  resume: ResumeData;
  projects: Project[];
  contact: ContactData;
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
