import { Package, AlertTriangle, CheckCircle, Truck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/Card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '@/shared/components/Table';
import { inventoryItems } from '@/projects/inventory/data/items';

const stats = [
  { label: 'Total SKUs', value: inventoryItems.length, icon: Package },
  { label: 'In Stock', value: inventoryItems.filter((i) => i.status === 'In Stock').length, icon: CheckCircle },
  { label: 'Low Stock', value: inventoryItems.filter((i) => i.status === 'Low Stock').length, icon: AlertTriangle },
  { label: 'On Order', value: inventoryItems.filter((i) => i.status === 'On Order').length, icon: Truck },
];

export function InventoryHome() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Inventory Manager</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Monitor stock levels, track orders, and manage warehouse inventory in one place.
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
          <CardTitle>Inventory Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHead>
              <tr>
                <TableHeaderCell>SKU</TableHeaderCell>
                <TableHeaderCell>Product</TableHeaderCell>
                <TableHeaderCell>Quantity</TableHeaderCell>
                <TableHeaderCell>Location</TableHeaderCell>
                <TableHeaderCell>Status</TableHeaderCell>
              </tr>
            </TableHead>
            <TableBody>
              {inventoryItems.map((item) => (
                <TableRow key={item.sku}>
                  <TableCell>{item.sku}</TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell>{item.location}</TableCell>
                  <TableCell>{item.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
