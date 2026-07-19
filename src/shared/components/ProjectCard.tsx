import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import type { ProjectConfig } from '@/types/project';
import { Button } from '@/shared/components/Button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/shared/components/Card';
import { formatDate } from '@/shared/utils/cn';
import { cn } from '@/shared/utils/cn';

interface ProjectCardProps {
  project: ProjectConfig;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const Icon = project.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Card hover className="flex h-full flex-col overflow-hidden p-0">
        <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-accent/20 to-slate-200 dark:from-accent/30 dark:to-slate-800">
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute left-4 top-4 flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-accent shadow-soft dark:bg-slate-900/90">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            {project.featured ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/90 px-2.5 py-1 text-xs font-semibold text-amber-950">
                <Star className="h-3.5 w-3.5" aria-hidden="true" />
                Featured
              </span>
            ) : null}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <CardHeader className="mb-0">
            <CardTitle>{project.title}</CardTitle>
            <p className="text-sm text-muted">{project.description}</p>
          </CardHeader>

          <CardContent className="flex-1">
            <div className="flex flex-wrap gap-2">
              {project.technologies.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
            <p className="mt-4 inline-flex items-center gap-2 text-xs text-muted">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              Updated {formatDate(project.lastUpdated)}
            </p>
          </CardContent>

          <CardFooter className={cn('mt-auto border-t border-border pt-4')}>
            <Link to={project.route} className="w-full">
              <Button className="w-full">
                Open Project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </CardFooter>
        </div>
      </Card>
    </motion.article>
  );
}
