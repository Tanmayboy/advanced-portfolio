

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { aboutData } from '@/lib/data';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';
import { ProjectCard } from '@/components/project-card';
import { projects } from '@/lib/data';
import { CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { skills } from '@/lib/data';
import { AnimatedHeadline } from '@/components/animated-headline';
import { MotionDiv, MotionSection } from '@/components/motion';
import StarBorder from '@/components/ui/star-border';
import SpotlightCard from '@/components/ui/spotlight-card';

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <section
        id="home"
        className="flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center text-center"
      >
        <MotionDiv
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <Avatar className="mx-auto h-32 w-32 shadow-lg">
            <AvatarImage src={aboutData.avatar} alt={aboutData.name} />
            <AvatarFallback>{aboutData.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="bg-gradient-to-r from-primary to-fuchsia-500 bg-clip-text text-transparent">
              {aboutData.name}
            </span>
          </h1>
          <AnimatedHeadline />
          <p className="max-w-[700px] text-lg text-muted-foreground md:text-xl">
            {aboutData.bioShort}
          </p>
          <div className="my-8">
            <div className="loader"></div>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <StarBorder as={Link} href="/projects" color="hsl(var(--primary))">
              View My Work
            </StarBorder>
             <StarBorder as={Link} href="#about" color="hsl(var(--primary))">
              About Me
            </StarBorder>
          </div>
        </MotionDiv>
        <MotionDiv 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5, ease: 'easeInOut' }}
          className="absolute bottom-12"
        >
          <div className="animate-bounce">
            <ArrowDown className="h-6 w-6 text-muted-foreground" />
          </div>
        </MotionDiv>
      </section>

      <MotionSection
        id="projects"
        className="py-16 md:py-24"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-12">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Featured Projects</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">A selection of projects that showcase my skills and passion for development.</p>
        </div>
        <MotionDiv
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {projects.slice(0, 3).map((project) => (
            <MotionDiv key={project.id} variants={cardVariants}>
              <ProjectCard project={project} />
            </MotionDiv>
          ))}
        </MotionDiv>
         <div className="mt-12 text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/projects">View All Projects</Link>
          </Button>
        </div>
      </MotionSection>

      <MotionSection 
        id="skills"
        className="py-16 md:py-24"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-12 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">My Toolbox</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">The technologies and tools I use to bring ideas to life.</p>
        </div>
        <MotionDiv
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
            {skills.map((category) => (
            <MotionDiv key={category.name} variants={cardVariants}>
              <SpotlightCard className="flex h-full flex-col">
                  <CardHeader className="flex flex-row items-center gap-4">
                  <category.icon className="h-8 w-8 text-primary transition-transform duration-300 group-hover:scale-125" />
                  <CardTitle className="font-headline text-2xl">{category.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                  <ul className="space-y-3">
                      {category.skills.map((skill) => (
                      <li key={skill.name} className="flex items-center gap-3">
                          <skill.icon className="h-5 w-5 text-muted-foreground" />
                          <span className="text-foreground/90">{skill.name}</span>
                      </li>
                      ))}
                  </ul>
                  </CardContent>
              </SpotlightCard>
            </MotionDiv>
            ))}
        </MotionDiv>
        <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline">
                <Link href="/skills">See All Skills</Link>
            </Button>
        </div>
      </MotionSection>

      <MotionSection
        id="about"
        className="py-16 md:py-24"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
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
      </MotionSection>
    </div>
  );
}

    
