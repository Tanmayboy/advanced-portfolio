import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { aboutData } from '@/lib/data';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';
import { ProjectCard } from '@/components/project-card';
import { projects } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { skills } from '@/lib/data';


export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <section
        id="home"
        className="flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center text-center"
      >
        <div className="space-y-6">
          <Avatar className="mx-auto h-32 w-32 shadow-lg">
            <AvatarImage src={aboutData.avatar} alt={aboutData.name} />
            <AvatarFallback>{aboutData.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            {aboutData.name}
          </h1>
          <p className="max-w-[700px] text-lg text-muted-foreground md:text-xl">
            {aboutData.title}
          </p>
          <p className="max-w-[700px] text-lg text-muted-foreground md:text-xl">
            {aboutData.bioShort}
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg">
              <Link href="/projects">View My Work</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="#about">About Me</Link>
            </Button>
          </div>
        </div>
        <div className="absolute bottom-12 animate-bounce">
          <ArrowDown className="h-6 w-6 text-muted-foreground" />
        </div>
      </section>

      <section id="projects" className="py-16 md:py-24">
        <div className="text-center mb-12">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Featured Projects</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">A selection of projects that showcase my skills and passion for development.</p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
         <div className="mt-12 text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/projects">View All Projects</Link>
          </Button>
        </div>
      </section>

      <section id="skills" className="py-16 md:py-24">
        <div className="mb-12 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">My Toolbox</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">The technologies and tools I use to bring ideas to life.</p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((category) => (
            <Card key={category.name} className="neumorphism-card">
                <CardHeader className="flex flex-row items-center gap-4">
                <category.icon className="h-8 w-8 text-primary" />
                <CardTitle className="font-headline text-2xl">{category.name}</CardTitle>
                </CardHeader>
                <CardContent>
                <ul className="space-y-3">
                    {category.skills.map((skill) => (
                    <li key={skill.name} className="flex items-center gap-3">
                        <skill.icon className="h-5 w-5 text-muted-foreground" />
                        <span className="text-foreground/90">{skill.name}</span>
                    </li>
                    ))}
                </ul>
                </CardContent>
            </Card>
            ))}
        </div>
        <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline">
                <Link href="/skills">See All Skills</Link>
            </Button>
        </div>
      </section>

      <section id="about" className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl space-y-8 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">About Me</h2>
          <div className="space-y-4 text-left text-lg text-muted-foreground">
            {aboutData.bioLong.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <div className="flex justify-center space-x-4 pt-4">
              <Button variant="ghost" size="icon" asChild>
                <a href={aboutData.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Github className="h-6 w-6" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href={aboutData.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin className="h-6 w-6" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href={`mailto:${aboutData.socials.email}`} aria-label="Email">
                  <Mail className="h-6 w-6" />
                </a>
              </Button>
          </div>
        </div>
      </section>
    </div>
  );
}