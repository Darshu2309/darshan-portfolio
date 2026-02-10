export interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  icon?: string;
}

export interface Experience {
  role: string;
  company?: string;
  period?: string;
  details: string[];
}

export interface SkillData {
  subject: string;
  A: number;
  fullMark: number;
}

export interface BarData {
  name: string;
  level: number;
}
