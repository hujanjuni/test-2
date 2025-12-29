
export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  role: string;
  year: string;
  tags: string[];
  imageUrl: string;
  accentColor: string;
}

export interface Skill {
  name: string;
  level: number;
}
