export interface CarRecord {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  type: string;
  mpg: number;
  rating: number;
}

export const cars: CarRecord[] = [
  { id: '1', brand: 'Tesla', model: 'Model 3', year: 2025, price: 42990, type: 'Electric', mpg: 132, rating: 4.8 },
  { id: '2', brand: 'Toyota', model: 'Camry', year: 2024, price: 28900, type: 'Sedan', mpg: 32, rating: 4.6 },
  { id: '3', brand: 'Ford', model: 'Mustang', year: 2025, price: 38995, type: 'Coupe', mpg: 22, rating: 4.7 },
  { id: '4', brand: 'Honda', model: 'CR-V', year: 2024, price: 31950, type: 'SUV', mpg: 30, rating: 4.5 },
  { id: '5', brand: 'BMW', model: 'X5', year: 2025, price: 65900, type: 'SUV', mpg: 24, rating: 4.6 },
  { id: '6', brand: 'Hyundai', model: 'Ioniq 5', year: 2025, price: 41950, type: 'Electric', mpg: 114, rating: 4.7 },
  { id: '7', brand: 'Mercedes', model: 'C-Class', year: 2024, price: 48900, type: 'Sedan', mpg: 28, rating: 4.5 },
  { id: '8', brand: 'Toyota', model: 'RAV4', year: 2025, price: 33475, type: 'SUV', mpg: 31, rating: 4.6 },
];
