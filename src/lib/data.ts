
import type { LucideIcon } from 'lucide-react';
import { Code, Server, Smartphone, Wrench, Briefcase, User, GitBranch } from 'lucide-react';
import { PlaceHolderImages } from './placeholder-images';
import type { CardNavItem } from '@/components/card-nav';

export const mainNav = [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'Skills', href: '/skills' },
    { label: 'Contact', href: '/contact' },
];

export const cardNavItems: CardNavItem[] = [
    {
        label: 'Explore',
        bgColor: 'hsl(var(--secondary))',
        textColor: 'hsl(var(--secondary-foreground))',
        links: [
            { label: 'Home', href: '/', ariaLabel: 'Navigate to Home page' },
            { label: 'My Skills', href: '/skills', ariaLabel: 'Navigate to Skills page' },
        ]
    },
    {
        label: 'Projects',
        bgColor: 'hsl(var(--secondary))',
        textColor: 'hsl(var(--secondary-foreground))',
        links: [
            { label: 'View All Projects', href: '/projects', ariaLabel: 'Navigate to Projects page' },
            { label: 'E-commerce Platform', href: '/projects/project-1', ariaLabel: 'View Project 1' },
            { label: 'Analytics Dashboard', href: '/projects/project-2', ariaLabel: 'View Project 2' },
        ]
    },
    {
        label: 'Connect',
        bgColor: 'hsl(var(--secondary))',
        textColor: 'hsl(var(--secondary-foreground))',
        links: [
            { label: 'Contact Me', href: '/contact', ariaLabel: 'Navigate to Contact page' },
            { label: 'GitHub', href: 'https://github.com', ariaLabel: 'Open GitHub profile' },
            { label: 'LinkedIn', href: 'https://linkedin.com', ariaLabel: 'Open LinkedIn profile' },
        ]
    }
];

export const aboutData = {
    name: 'Alex Doe',
    title: 'Senior Full-Stack Developer & UI/UX Enthusiast',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    bioShort: 'Crafting elegant, high-performance web applications from concept to deployment.',
    bioLong: [
        'With over a decade of experience in software development, I specialize in building robust and scalable solutions. My passion lies in the intersection of thoughtful design and powerful technology, creating seamless user experiences that are both beautiful and functional.',
        'I thrive on solving complex problems and am constantly exploring new technologies to push the boundaries of what\'s possible on the web. From architecting backend systems to designing pixel-perfect UIs, I enjoy every aspect of the development lifecycle.',
    ],
    socials: {
        github: 'https://github.com',
        linkedin: 'https://linkedin.com',
        email: 'alex.doe@example.com'
    }
};

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || 'https://picsum.photos/seed/placeholder/600/400';

export const projects = [
    {
        id: 'project-1',
        title: 'E-Commerce Platform',
        description: 'A full-featured e-commerce platform with a custom CMS and integrated payment processing. Designed for high traffic and conversions.',
        tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Stripe', 'PostgreSQL'],
        liveUrl: '#',
        githubUrl: '#',
        image: findImage('project-e-commerce'),
        imageHint: 'web application',
        codeSnippet: `
// Example: Product Component in React
import Image from 'next/image';

const ProductCard = ({ product }) => (
  <div className="card">
    <Image src={product.image} alt={product.name} width={300} height={200} />
    <h3>{product.name}</h3>
    <p>\${product.price}</p>
    <button>Add to Cart</button>
  </div>
);
        `
    },
    {
        id: 'project-2',
        title: 'Analytics Dashboard',
        description: 'A real-time analytics dashboard for a SaaS product, providing deep insights into user behavior and application performance.',
        tech: ['React', 'D3.js', 'Node.js', 'WebSocket', 'Redis'],
        liveUrl: '#',
        githubUrl: '#',
        image: findImage('project-analytics-dashboard'),
        imageHint: 'dashboard data',
        codeSnippet: `
// Example: Real-time data fetching with WebSocket
useEffect(() => {
  const socket = new WebSocket('wss://api.example.com/data');

  socket.onmessage = (event) => {
    const newData = JSON.parse(event.data);
    setData(currentData => [...currentData, newData]);
  };

  return () => socket.close();
}, []);
        `
    },
    {
        id: 'project-3',
        title: 'Project Management Tool',
        description: 'A collaborative project management tool with features like task boards, timelines, and team communication.',
        tech: ['Vue.js', 'Firebase', 'Vuetify', 'Node.js'],
        liveUrl: '#',
        githubUrl: '#',
        image: findImage('project-task-manager'),
        imageHint: 'task manager',
        codeSnippet: `
// Example: Vue.js Firestore integration
async function getTasks() {
  const tasksCol = collection(db, 'tasks');
  const taskSnapshot = await getDocs(tasksCol);
  const taskList = taskSnapshot.docs.map(doc => doc.data());
  return taskList;
}
        `
    }
];

type Skill = {
    name: string;
    icon: LucideIcon;
};

type SkillCategory = {
    name: string;
    icon: LucideIcon;
    skills: Skill[];
};

export const skills: SkillCategory[] = [
    {
        name: 'Frontend',
        icon: Code,
        skills: [
            { name: 'React / Next.js', icon: Code },
            { name: 'TypeScript', icon: Code },
            { name: 'Tailwind CSS', icon: Code },
            { name: 'Vue.js', icon: Code },
            { name: 'HTML5 & CSS3', icon: Code },
        ]
    },
    {
        name: 'Backend',
        icon: Server,
        skills: [
            { name: 'Node.js / Express', icon: Server },
            { name: 'Python / Django', icon: Server },
            { name: 'PostgreSQL', icon: Server },
            { name: 'MongoDB', icon: Server },
            { name: 'GraphQL', icon: Server },
        ]
    },
    {
        name: 'DevOps & Tools',
        icon: Wrench,
        skills: [
            { name: 'Docker', icon: Wrench },
            { name: 'Git & GitHub', icon: GitBranch },
            { name: 'Vercel', icon: Wrench },
            { name: 'AWS', icon: Wrench },
            { name: 'Figma', icon: Wrench },
        ]
    }
];
