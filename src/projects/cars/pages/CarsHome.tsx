import { Car, Fuel, Gauge, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/Card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '@/shared/components/Table';
import { cars } from '@/projects/cars/data/cars';

const stats = [
  { label: 'Total Vehicles', value: cars.length, icon: Car },
  { label: 'Avg. MPG', value: '32', icon: Fuel },
  { label: 'Avg. Rating', value: '4.6', icon: Gauge },
  { label: 'Brands', value: '6', icon: Users },
];

export function CarsHome() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Cars Catalog</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Explore a curated collection of vehicles with specs, ratings, and comparison tools.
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

      <Card>
        <CardHeader>
          <CardTitle>Featured Inventory</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHead>
              <tr>
                <TableHeaderCell>Model</TableHeaderCell>
                <TableHeaderCell>Brand</TableHeaderCell>
                <TableHeaderCell>Year</TableHeaderCell>
                <TableHeaderCell>Price</TableHeaderCell>
                <TableHeaderCell>Rating</TableHeaderCell>
              </tr>
            </TableHead>
            <TableBody>
              {cars.slice(0, 5).map((car) => (
                <TableRow key={car.id}>
                  <TableCell>{car.model}</TableCell>
                  <TableCell>{car.brand}</TableCell>
                  <TableCell>{car.year}</TableCell>
                  <TableCell>${car.price.toLocaleString()}</TableCell>
                  <TableCell>{car.rating}/5</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
