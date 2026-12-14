import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/data/profile';

const channels = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: Mail,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/mkerney',
    href: profile.linkedin,
    Icon: Linkedin,
  },
  {
    label: 'GitHub',
    value: 'github.com/mkerney',
    href: profile.github,
    Icon: Github,
  },
];

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <h2 className="section-heading">Contact</h2>
      <p className="section-subheading">
        Send me a message about a project, a role, or a question about anything on this site.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {channels.map(({ label, value, href, Icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noreferrer"
            className="flex items-center gap-3 rounded-2xl border border-border bg-surface-elevated/60 p-5 transition hover:border-accent/60 hover:text-accent"
          >
            <Icon className="h-5 w-5 shrink-0" />
            <span className="min-w-0">
              <span className="block text-xs uppercase tracking-wide text-muted">{label}</span>
              <span className="block truncate text-sm font-medium">{value}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
