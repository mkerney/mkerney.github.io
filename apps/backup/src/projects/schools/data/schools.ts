export interface SchoolRecord {
  id: string;
  name: string;
  city: string;
  state: string;
  type: string;
  rating: number;
  students: number;
}

export const schools: SchoolRecord[] = [
  { id: '1', name: 'Hyderabad Public School', city: 'Hyderabad', state: 'Telangana', type: 'Private', rating: 4.7, students: 2200 },
  { id: '2', name: 'Delhi Public School', city: 'Delhi', state: 'Delhi', type: 'Private', rating: 4.8, students: 3100 },
  { id: '3', name: 'National Public School', city: 'Bengaluru', state: 'Karnataka', type: 'Private', rating: 4.6, students: 1800 },
  { id: '4', name: 'St. Xavier High School', city: 'Mumbai', state: 'Maharashtra', type: 'Private', rating: 4.5, students: 1500 },
  { id: '5', name: 'Kendriya Vidyalaya', city: 'Pune', state: 'Maharashtra', type: 'Public', rating: 4.4, students: 2400 },
  { id: '6', name: 'Chennai Central School', city: 'Chennai', state: 'Tamil Nadu', type: 'Public', rating: 4.3, students: 1900 },
];
