import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { apps, archive } from '@/data/projects';
import { caseStudies } from '@/data/caseStudies';

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <h2 className="section-heading">Work</h2>
      <p className="section-subheading">
        Client projects I built or helped build, then the apps of my own that you can open now.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {caseStudies.map((study, index) => (
          <motion.article
            key={study.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.04 }}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <h3 className="text-lg font-semibold">{study.title}</h3>
            {study.role ? (
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-accent">
                {study.role}
              </p>
            ) : null}
            <p className="mt-3 text-sm leading-relaxed text-muted">{study.description}</p>
          </motion.article>
        ))}
      </div>

      <h3 className="mt-16 text-2xl font-bold tracking-tight">Live apps</h3>
      <p className="mt-2 text-sm text-muted">
        Built by me and hosted on this domain. Each one opens at its own address.
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {apps.map((app) => (
          <a
            key={app.id}
            href={app.href}
            className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-soft"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <h4 className="text-base font-semibold">{app.title}</h4>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition group-hover:text-accent" />
              </div>
              <p className="mt-2 text-sm text-muted">{app.description}</p>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {app.tags.map((tag) => (
                <li key={tag} className="pill">
                  {tag}
                </li>
              ))}
            </ul>
          </a>
        ))}
      </div>

      <a
        href={archive.href}
        className="mt-5 flex flex-col gap-2 rounded-2xl border border-dashed border-border bg-surface/60 p-6 transition hover:border-accent/60"
      >
        <span className="text-sm font-semibold">{archive.title}</span>
        <span className="text-sm text-muted">{archive.description}</span>
      </a>
    </section>
  );
}
