import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Code, ExternalLink, Github, Zap } from 'lucide-react';
import { CodePreview } from './code-preview';

type Project = {
    id: string;
    title: string;
    description: string;
    roi: string;
    tech: string[];
    liveUrl: string;
    githubUrl: string;
    image: string;
    imageHint: string;
    codeSnippet: string;
};

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="group flex flex-col overflow-hidden transition-all duration-300 ease-in-out hover:shadow-lg dark:border-neutral-700 dark:hover:shadow-primary/20">
      <CardHeader>
        <div className="relative aspect-video w-full overflow-hidden rounded-lg">
            <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={project.imageHint}
            />
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <CardTitle className="font-headline text-2xl group-hover:text-primary">{project.title}</CardTitle>
        <CardDescription>{project.description}</CardDescription>
        
        <div className="flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <Badge key={item} variant="secondary">
              {item}
            </Badge>
          ))}
        </div>
        <div className="flex items-start gap-3 rounded-lg border border-dashed border-primary/50 bg-primary/10 p-4">
          <Zap className="h-6 w-6 flex-shrink-0 text-primary" />
          <div>
            <h4 className="font-semibold text-primary">Impact & ROI</h4>
            <p className="text-sm text-primary-foreground/80">{project.roi}</p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <div className="flex gap-2">
            <Button variant="outline" size="sm" asChild>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" /> Live
                </a>
            </Button>
            <Button variant="outline" size="sm" asChild>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" /> Source
                </a>
            </Button>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm">
              <Code className="mr-2 h-4 w-4" /> Preview
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>Code Snippet: {project.title}</DialogTitle>
              <DialogDescription>
                A glimpse into the project's codebase.
              </DialogDescription>
            </DialogHeader>
            <CodePreview code={project.codeSnippet} />
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}