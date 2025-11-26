import { ProjectCard } from '@/components/project-card';
import { projects } from '@/lib/data';

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="text-center mb-12">
        <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">My Work</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">A selection of projects that showcase my skills and passion for development.</p>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
