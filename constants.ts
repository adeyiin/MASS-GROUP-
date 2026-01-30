import { Project, BlogPost, Testimonial, TeamMember, HistoryItem, VisionItem, ClientLogo } from './types';

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact Us', path: '/contact' },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'City Center Mall',
    category: 'Commercial',
    client: 'Majid Al Futtaim',
    location: 'Cairo, Egypt',
    scale: '1/200',
    dimensions: '250 x 450 cm',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1519567261066-bc8578aee95e?q=80&w=1000&auto=format&fit=crop',
    description: 'A massive commercial complex featuring intricate interior details.'
  },
  {
    id: '2',
    title: 'City Center Mall',
    category: 'Commercial',
    client: 'Majid Al Futtaim',
    location: 'Alexandria',
    scale: '1/200',
    dimensions: '250 x 450 cm',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1582037928769-181f242afcf8?q=80&w=1000&auto=format&fit=crop',
    description: 'Luxury resort modeling with water features.'
  },
  {
    id: '3',
    title: 'City Center Mall',
    category: 'Commercial',
    client: 'Majid Al Futtaim',
    location: 'Dubai, UAE',
    scale: '1/200',
    dimensions: '250 x 450 cm',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=1000&auto=format&fit=crop',
    description: 'High-rise residential towers showcasing vertical living.'
  },
  {
    id: '4',
    title: 'Green Valley',
    category: 'Residential',
    client: 'Palm Hills',
    location: 'October City',
    scale: '1/150',
    dimensions: '300 x 200 cm',
    year: '2023',
    image: 'https://picsum.photos/id/16/800/600',
    description: 'A sprawling residential compound model highlighting green spaces.'
  },
   {
    id: '5',
    title: 'Tech Park Zone',
    category: 'Industrial',
    client: 'Silicon Oasis',
    location: 'New Capital',
    scale: '1/250',
    dimensions: '400 x 400 cm',
    year: '2024',
    image: 'https://picsum.photos/id/60/800/600',
    description: 'Detailed industrial layout for a new technology park.'
  },
  {
    id: '6',
    title: 'Marina Residence',
    category: 'Residential',
    client: 'Orascom',
    location: 'El Gouna',
    scale: '1/100',
    dimensions: '150 x 300 cm',
    year: '2023',
    image: 'https://picsum.photos/id/76/800/600',
    description: 'Waterfront residential project with realistic water effects.'
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: '1',
    title: 'Mastering Scale: The Art of Architectural Model Making',
    date: 'November 15, 2024',
    category: 'Model Making Techniques',
    excerpt: 'Explore the essential techniques and precision required to create stunning architectural models that bring designs to life.',
    image: 'https://images.unsplash.com/photo-1558442074-3c19857bc1d7?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'Modern Architecture Trends Shaping 2025',
    date: 'November 8, 2024',
    category: 'Architecture Tips',
    excerpt: 'Discover the latest architectural trends and how they influence the way we approach model making in today\'s world.',
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '3',
    title: 'Behind the Scenes: Creating Award-Winning Models',
    date: 'October 28, 2024',
    category: 'Projects',
    excerpt: 'Take a closer look at our process for creating the architectural models that have won international recognition.',
    image: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '4',
    title: 'Innovation in Material Selection for Precision',
    date: 'October 20, 2024',
    category: 'Industry News',
    excerpt: 'Learn about the cutting-edge materials we use to achieve unprecedented detail and durability in architectural modeling.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop' 
  },
   {
    id: '5',
    title: 'From Blueprint to Reality: Our Design Process',
    date: 'October 12, 2024',
    category: 'Model Making Techniques',
    excerpt: 'Understand the journey from initial architectural plans to finished models, and how we ensure every detail is perfect.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '6',
    title: 'Essential Tips for Architectural Model',
    date: 'October 5, 2024',
    category: 'Architecture Tips',
    excerpt: 'Master the art of showcasing your architectural models with professional photography techniques and lighting.',
    image: 'https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?q=80&w=800&auto=format&fit=crop'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Mr. Mahmoud Adly',
    role: 'Manager',
    company: 'Palm Hills',
    content: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=100&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Mr. Mahmoud Adly',
    role: 'Manager',
    company: 'Foster + Partners',
    content: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop'
  },
   {
    id: '3',
    name: 'Mr. Mahmoud Adly',
    role: 'Manager',
    company: 'Emaar Misr',
    content: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=100&auto=format&fit=crop'
  }
];

export const TEAM: TeamMember[] = [
  { id: '1', name: 'Mr. Youssry Abd el Lateef', role: 'Architecture Engineer', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=500&auto=format&fit=crop' },
  { id: '2', name: 'Mr. Alaa Mohamed Kenawy', role: 'Architecture Engineer', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=500&auto=format&fit=crop' },
  { id: '3', name: 'Mr. Mostafa Ibrahim Ismael', role: 'Architecture Engineer', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=500&auto=format&fit=crop' },
  { id: '4', name: 'Mr. Baher El Shazly', role: 'Architecture Engineer', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=500&auto=format&fit=crop' },
  { id: '5', name: 'Mr. Amr Abdelazim', role: 'Architecture Engineer', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500&auto=format&fit=crop' },
  { id: '6', name: 'Mr. Amr Kamal', role: 'Architecture Engineer', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=500&auto=format&fit=crop' },
];

export const HISTORY_ITEMS: HistoryItem[] = [
  { year: '1992', title: 'Started in Egypt', description: 'Our first company with 10 workers station and 150 meters square.' },
  { year: '1994', title: 'Early Growth', description: 'Expanded operations and established foundation.' },
  { year: '1996', title: 'Team Expansion', description: '350 meters square with 15 technicians and workers.' },
  { year: '2000', title: 'Significant Growth', description: '700 meters square with 35 technicians and workers.' },
  { year: '2006', title: 'Branch Expansion', description: 'Our branch was expanded.' },
  // Second Row (Reverse Order for Logic)
  { year: '2011', title: 'Vision Resumed', description: 'Resumed our dream.' },
  { year: '2013', title: 'Continued Growth', description: 'Strengthening our presence.' },
  { year: '2015', title: 'Hong Kong Branch', description: 'Our second branch (Hong Kong), with 10 workers.' },
  { year: '2017', title: 'Largest Facility', description: 'The opening of the largest models 3D company in the middle east area 1000 meter with 100 technicians and workers.' },
  { year: '2025', title: 'Now in Riyadh', description: 'Expanding to Saudi Arabia market.' },
];

export const VISION_ITEMS: VisionItem[] = [
  { 
    title: 'Turning Ideas Into Reality', 
    points: ['We create highly accurate architectural models.', 'We capture the essence of your concept clearly.', 'We deliver clean, polished work that reflects your vision.']
  },
  { 
    title: 'Innovation & High Quality', 
    points: ['We use advanced technology in every model.', 'Durable materials with expert craftsmanship.', 'Every piece is built with maximum precision.']
  },
  { 
    title: 'Redefining Model Making', 
    points: ['Full commitment to quality and clarity.', 'Continuous improvement in techniques and detailing.', 'Our goal is to elevate the industry and make your work stand out.']
  },
];

export const CLIENTS: ClientLogo[] = [
  { id: '1', name: 'Saudia', logo: 'https://logo.clearbit.com/saudia.com' },
  { id: '2', name: 'Palm Hills', logo: 'https://logo.clearbit.com/palmhillsdevelopments.com' },
  { id: '3', name: 'Carrefour', logo: 'https://logo.clearbit.com/carrefour.com' },
  { id: '4', name: 'Ceramica Cleopatra', logo: 'https://logo.clearbit.com/cleopatragroup.com' },
  { id: '5', name: 'Egyptair', logo: 'https://logo.clearbit.com/egyptair.com' },
  { id: '6', name: 'Ministry', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/27/Seal_of_the_Ministry_of_Interior_of_Egypt.png' },
  { id: '7', name: 'Al Ahly', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/8/84/Al_Ahly_SC_logo.svg/1200px-Al_Ahly_SC_logo.svg.png' },
  { id: '8', name: 'GUC', logo: 'https://logo.clearbit.com/guc.edu.eg' },
];