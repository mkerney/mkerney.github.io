import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { apps, archive } from '@/data/projects';

export function Work() {
  return (
    <section id="work" className="border-y border-border bg-surface-elevated/40 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="section-heading">Work</h2>
        <p className="section-subheading">
          Live apps, built and hosted by me. Each one runs under its own address on this domain.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {apps.map((app, index) => (
            <motion.a
              key={app.id}
              href={app.href}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-soft"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold">{app.title}</h3>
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
            </motion.a>
          ))}
        </div>

        <a
          href={archive.href}
          className="mt-5 flex flex-col gap-2 rounded-2xl border border-dashed border-border bg-surface/60 p-6 transition hover:border-accent/60"
        >
          <span className="text-sm font-semibold">{archive.title}</span>
          <span className="text-sm text-muted">{archive.description}</span>
        </a>
      </div>
    </section>
  );
}
