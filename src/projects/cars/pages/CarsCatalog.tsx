import { useMemo, useState } from 'react';
import { Input, Select } from '@/shared/components/Form';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/Card';
import { cars } from '@/projects/cars/data/cars';

export function CarsCatalog() {
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('all');

  const brands = useMemo(
    () => ['all', ...Array.from(new Set(cars.map((car) => car.brand)))],
    [],
  );

  const filtered = useMemo(() => {
    return cars.filter((car) => {
      const matchesBrand = brand === 'all' || car.brand === brand;
      const matchesSearch =
        !search ||
        [car.model, car.brand, car.type].join(' ').toLowerCase().includes(search.toLowerCase());
      return matchesBrand && matchesSearch;
    });
  }, [brand, search]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Full Catalog</h1>
        <p className="mt-2 text-muted">Filter vehicles by brand or search by model.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_220px]">
        <Input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search models…"
          aria-label="Search cars"
        />
        <Select
          value={brand}
          onChange={(event) => setBrand(event.target.value)}
          options={brands.map((value) => ({
            value,
            label: value === 'all' ? 'All brands' : value,
          }))}
          aria-label="Filter by brand"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((car) => (
          <Card key={car.id} hover>
            <CardHeader>
              <CardTitle>
                {car.brand} {car.model}
              </CardTitle>
              <p className="text-sm text-muted">
                {car.year} · {car.type}
              </p>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-accent">${car.price.toLocaleString()}</p>
              <p className="mt-2 text-sm text-muted">
                {car.mpg} MPG · Rating {car.rating}/5
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
