import { motion } from 'framer-motion';
import { ArrowDown, Mail, MapPin } from 'lucide-react';
import { profile } from '@/data/profile';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-indigo-500/10" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="pill">
            <span className="mr-2 h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Open to new work
          </span>
          <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-lg font-medium text-accent sm:text-xl">{profile.title}</p>
          <p className="mt-5 max-w-xl text-base text-muted sm:text-lg">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition hover:opacity-90"
            >
              See the work
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-5 py-3 text-sm font-semibold transition hover:border-accent hover:text-accent"
            >
              <Mail className="h-4 w-4" />
              Email me
            </a>
          </div>

          <p className="mt-8 inline-flex items-center gap-2 text-sm text-muted">
            <MapPin className="h-4 w-4" />
            {profile.location}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-panel p-4"
        >
          <img
            src={profile.avatar}
            alt={`Portrait of ${profile.name}`}
            className="aspect-square w-full rounded-xl object-cover"
            width={480}
            height={480}
          />
        </motion.div>
      </div>
    </section>
  );
}
