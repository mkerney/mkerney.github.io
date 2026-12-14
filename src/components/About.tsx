import { GraduationCap } from 'lucide-react';
import { profile, skillGroups } from '@/data/profile';

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="section-heading">About</h2>
          <div className="mt-4 space-y-4">
            {profile.bio.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>
          <p className="mt-6 inline-flex items-start gap-2 text-sm text-muted">
            <GraduationCap className="mt-0.5 h-4 w-4 shrink-0" />
            {profile.education}
          </p>
        </div>

        <div id="skills" className="scroll-mt-24">
          <h2 className="section-heading">Skills</h2>
          <div className="mt-6 grid gap-4">
            {skillGroups.map((group) => (
              <div
                key={group.name}
                className="rounded-2xl border border-border bg-surface-elevated/60 p-5"
              >
                <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">
                  {group.name}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm dark:bg-slate-800"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
