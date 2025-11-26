import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { skills } from '@/lib/data';

export default function SkillsPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">My Toolbox</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">The technologies and tools I use to bring ideas to life.</p>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((category) => (
          <Card key={category.name} className="flex flex-col transition-all duration-300 ease-in-out hover:shadow-lg dark:border-neutral-700 dark:hover:shadow-primary/20">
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
    </div>
  );
}