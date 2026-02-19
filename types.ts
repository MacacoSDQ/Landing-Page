
export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
}

export interface Skill {
  name: string;
  level: number;
  category: 'Frontend' | 'Backend' | 'Design' | 'Others';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface PortfolioData {
  name: string;
  role: string;
  bio: string;
  location: string;
  email: string;
  phone: string;
  profileImage: string;
  skills: Skill[];
  projects: Project[];
}
