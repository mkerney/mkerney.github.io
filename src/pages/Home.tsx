import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Search,
  Sparkles,
} from 'lucide-react';
import { featuredProjects, projects, searchProjects } from '@/projects/registry';
import { SEOHead } from '@/shared/components/SEOHead';
import { ProjectCard } from '@/shared/components/ProjectCard';
import { Button } from '@/shared/components/Button';
import { Input } from '@/shared/components/Form';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/Card';
import { useDebounce } from '@/shared/hooks';
import { profile, recentUpdates, skills } from '@/shared/utils/site-data';
import { formatDate, getRelativeTime } from '@/shared/utils/cn';
import { getProjectById } from '@/projects/registry';

export function Home() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 250);

  const filteredProjects = useMemo(
    () => searchProjects(debouncedQuery),
    [debouncedQuery],
  );

  return (
    <>
      <SEOHead
        title="Portfolio"
        description={profile.bio}
        path="/"
      />

      {/* Hero / Profile */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-indigo-500/10" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
              <Sparkles className="h-3.5 w-3.5" />
              Available for interesting projects
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-4 text-xl text-accent">{profile.title}</p>
            <p className="mt-6 max-w-2xl text-lg text-muted">{profile.bio}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-muted">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {profile.location}
              </span>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 hover:text-accent">
                <Mail className="h-4 w-4" />
                {profile.email}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Button variant="secondary">
                  <Github className="h-4 w-4" />
                  GitHub
                </Button>
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Button variant="secondary">
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </Button>
              </a>
              <a href="#projects">
                <Button>
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-panel p-6"
          >
            <img
              src={profile.avatar}
              alt={`${profile.name} avatar`}
              className="mx-auto aspect-square w-full max-w-sm rounded-3xl object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* About & Skills */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="section-heading">About</h2>
            <p className="section-subheading">
              I build scalable frontends and developer-friendly systems. This site demonstrates a
              multi-project architecture where each app lives under its own route while sharing a
              unified design system.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {skills.map((category) => (
              <Card key={category.name} glass>
                <CardHeader>
                  <CardTitle>{category.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg bg-slate-100 px-3 py-2 text-sm dark:bg-slate-800"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="border-y border-border bg-surface-elevated/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="section-heading">Featured Projects</h2>
              <p className="section-subheading">
                Highlighted apps with rich UI, independent routing, and shared components.
              </p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* All Projects + Search */}
      <section id="projects" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="section-heading">All Projects</h2>
            <p className="section-subheading">
              Search by name, technology, or tag. New projects are registered automatically.
            </p>
          </div>
          <div className="w-full max-w-md">
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects…"
              aria-label="Search projects"
            />
            <p className="mt-2 flex items-center gap-2 text-xs text-muted">
              <Search className="h-3.5 w-3.5" />
              {filteredProjects.length} of {projects.length} projects
            </p>
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        ) : (
          <Card className="text-center">
            <p className="text-muted">No projects match your search.</p>
          </Card>
        )}
      </section>

      {/* Recent Updates */}
      <section className="border-t border-border bg-surface-elevated/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="section-heading">Recent Updates</h2>
          <p className="section-subheading">Latest changes across the portfolio.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {recentUpdates.map((update, index) => {
              const linkedProject = update.projectId
                ? getProjectById(update.projectId)
                : undefined;

              return (
                <motion.div
                  key={update.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card hover>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <CardTitle>{update.title}</CardTitle>
                        <p className="mt-2 text-sm text-muted">{update.description}</p>
                        {linkedProject ? (
                          <p className="mt-3 text-xs font-medium text-accent">
                            {linkedProject.title}
                          </p>
                        ) : null}
                      </div>
                      <div className="text-right text-xs text-muted">
                        <p>{formatDate(update.date)}</p>
                        <p>{getRelativeTime(update.date)}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
