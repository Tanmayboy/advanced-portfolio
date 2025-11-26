import type { LucideIcon } from 'lucide-react';
import { Code, Server, Smartphone, Wrench, Briefcase, User, GitBranch } from 'lucide-react';
import { PlaceHolderImages } from './placeholder-images';

export const mainNav = [
    { title: 'Home', href: '/' },
    { title: 'Projects', href: '/projects' },
    { title: 'Skills', href: '/skills' },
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
        roi: 'Increased customer conversion by 25% and reduced page load times by 40%, leading to a significant boost in sales.',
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
        roi: 'Empowered the product team to make data-driven decisions, resulting in a 15% increase in user retention.',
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
        roi: 'Improved team productivity by 30% by centralizing workflows and communication.',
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
