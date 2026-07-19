import { Activity, DollarSign, TrendingUp, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/Card';

const metrics = [
  { label: 'Revenue', value: '$48.2k', change: '+12.4%', icon: DollarSign },
  { label: 'Active Users', value: '2,847', change: '+8.1%', icon: Users },
  { label: 'Conversion', value: '3.8%', change: '+0.6%', icon: TrendingUp },
  { label: 'Uptime', value: '99.9%', change: 'Stable', icon: Activity },
];

const chartBars = [40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88];

export function DashboardHome() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Analytics Dashboard</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Real-time business metrics, trend visualization, and performance monitoring.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.label} glass>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{metric.label}</CardTitle>
                  <Icon className="h-5 w-5 text-accent" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">{metric.value}</p>
                <p className="mt-1 text-sm text-emerald-600 dark:text-emerald-400">{metric.change}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Monthly Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-end gap-2">
            {chartBars.map((height, index) => (
              <div
                key={index}
                className="flex-1 rounded-t-lg bg-gradient-to-t from-accent to-indigo-300 dark:to-indigo-500"
                style={{ height: `${height}%` }}
                role="presentation"
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
