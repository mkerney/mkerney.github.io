export interface InventoryItem {
  sku: string;
  name: string;
  quantity: number;
  location: string;
  status: 'In Stock' | 'Low Stock' | 'On Order';
}

export const inventoryItems: InventoryItem[] = [
  { sku: 'SKU-001', name: 'Wireless Keyboard', quantity: 142, location: 'A-12', status: 'In Stock' },
  { sku: 'SKU-002', name: 'USB-C Hub', quantity: 18, location: 'B-04', status: 'Low Stock' },
  { sku: 'SKU-003', name: 'Monitor Stand', quantity: 64, location: 'C-08', status: 'In Stock' },
  { sku: 'SKU-004', name: 'Ergonomic Chair', quantity: 0, location: 'D-01', status: 'On Order' },
  { sku: 'SKU-005', name: 'Desk Lamp', quantity: 9, location: 'A-03', status: 'Low Stock' },
  { sku: 'SKU-006', name: 'Webcam HD', quantity: 87, location: 'B-11', status: 'In Stock' },
];
