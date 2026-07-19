import { useMemo, useState } from 'react';
import { Input, Select } from '@/shared/components/Form';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/Card';
import { schools } from '@/projects/schools/data/schools';

export function SchoolsDirectory() {
  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState('all');

  const states = useMemo(
    () => ['all', ...Array.from(new Set(schools.map((school) => school.state)))],
    [],
  );

  const filtered = useMemo(() => {
    return schools.filter((school) => {
      const matchesState = stateFilter === 'all' || school.state === stateFilter;
      const matchesSearch =
        !search ||
        [school.name, school.city, school.state, school.type]
          .join(' ')
          .toLowerCase()
          .includes(search.toLowerCase());
      return matchesState && matchesSearch;
    });
  }, [search, stateFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">School Directory</h1>
        <p className="mt-2 text-muted">Search and filter schools by location and type.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_220px]">
        <Input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search schools…"
          aria-label="Search schools"
        />
        <Select
          value={stateFilter}
          onChange={(event) => setStateFilter(event.target.value)}
          options={states.map((value) => ({
            value,
            label: value === 'all' ? 'All states' : value,
          }))}
          aria-label="Filter by state"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((school) => (
          <Card key={school.id} hover>
            <CardHeader>
              <CardTitle>{school.name}</CardTitle>
              <p className="text-sm text-muted">
                {school.city}, {school.state}
              </p>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted">
                {school.type} · Rating {school.rating}/5 · {school.students.toLocaleString()}{' '}
                students
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
