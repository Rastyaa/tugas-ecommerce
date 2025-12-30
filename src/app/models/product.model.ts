export interface Product {
  id: number;
  name: string;
  sku: string;
  category: string;
  price: number;
  oldPrice: number | null;
  stock: number;
  status: 'Active' | 'Inactive' | 'Draft';
  image: string;
  selected?: boolean;
}