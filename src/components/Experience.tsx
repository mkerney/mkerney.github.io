import { roles } from '@/data/experience';

export function Experience() {
  return (
    <section id="experience" className="border-y border-border bg-surface-elevated/40 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="section-heading">Experience</h2>
        <p className="section-subheading">More than 10 years of front-end and UI work.</p>

        <ol className="mt-10 space-y-4">
          {roles.map((role) => (
            <li
              key={role.company}
              className="flex flex-col gap-1 rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-base font-semibold">
                  {role.company}
                  {role.current ? (
                    <span className="ml-2 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      Current
                    </span>
                  ) : null}
                </p>
                <p className="mt-1 text-sm text-muted">{role.title}</p>
              </div>
              <p className="text-sm text-muted sm:text-right">{role.period}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
