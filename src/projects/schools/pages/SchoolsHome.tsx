import { Building2, MapPin, Star, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/Card';
import { schools } from '@/projects/schools/data/schools';

const stats = [
  { label: 'Schools Listed', value: schools.length, icon: Building2 },
  { label: 'States Covered', value: new Set(schools.map((s) => s.state)).size, icon: MapPin },
  { label: 'Avg. Rating', value: '4.6', icon: Star },
  { label: 'Total Students', value: '12.9k', icon: Users },
];

export function SchoolsHome() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Schools Directory</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Discover schools across regions with ratings, enrollment data, and type filters.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} glass>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{stat.label}</CardTitle>
                  <Icon className="h-5 w-5 text-accent" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {schools.slice(0, 4).map((school) => (
          <Card key={school.id} hover>
            <CardHeader>
              <CardTitle>{school.name}</CardTitle>
              <p className="text-sm text-muted">
                {school.city}, {school.state}
              </p>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted">
                {school.type} · {school.students.toLocaleString()} students · {school.rating}/5
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
