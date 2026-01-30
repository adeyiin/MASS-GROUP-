export interface Project {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Towers' | 'Industrial' | 'Hospitality';
  client: string;
  location: string;
  scale: string;
  dimensions: string;
  year: string;
  image: string;
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  image: string;
  excerpt: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface HistoryItem {
  year: string;
  title: string;
  description: string;
}

export interface VisionItem {
  title: string;
  points: string[];
}

export interface ClientLogo {
  id: string;
  name: string;
  logo: string;
}