import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
})
export class ProductsComponent implements OnInit {
  // Data produk dengan gambar placeholder yang pasti bekerja
  products: Product[] = [
    {
      id: 1,
      name: 'Wireless Bluetooth Headphones',
      sku: 'WH-1000XM4',
      category: 'Electronics',
      price: 299.99,
      oldPrice: 349.99,
      stock: 45,
      status: 'Active',
      image: this.getPlaceholderImage('Electronics', 'HP'),
    },
    {
      id: 2,
      name: 'Mechanical Gaming Keyboard',
      sku: 'MECH-KB-001',
      category: 'Accessories',
      price: 129.99,
      oldPrice: null,
      stock: 120,
      status: 'Active',
      image: this.getPlaceholderImage('Accessories', 'KB'),
    },
    {
      id: 3,
      name: 'Ultra HD 4K Monitor',
      sku: 'UHD-4K-27',
      category: 'Electronics',
      price: 499.99,
      oldPrice: 599.99,
      stock: 18,
      status: 'Active',
      image: this.getPlaceholderImage('Electronics', 'MN'),
    },
    {
      id: 4,
      name: 'Wireless Gaming Mouse',
      sku: 'WGM-002',
      category: 'Accessories',
      price: 79.99,
      oldPrice: null,
      stock: 0,
      status: 'Inactive',
      image: this.getPlaceholderImage('Accessories', 'MS'),
    },
    {
      id: 5,
      name: 'Laptop Stand Aluminum',
      sku: 'LS-AL-001',
      category: 'Accessories',
      price: 49.99,
      oldPrice: 59.99,
      stock: 75,
      status: 'Active',
      image: this.getPlaceholderImage('Accessories', 'LS'),
    },
    {
      id: 6,
      name: 'USB-C Hub 7-in-1',
      sku: 'USB-C-HUB7',
      category: 'Electronics',
      price: 39.99,
      oldPrice: null,
      stock: 200,
      status: 'Active',
      image: this.getPlaceholderImage('Electronics', 'UH'),
    },
    {
      id: 7,
      name: 'Ergonomic Office Chair',
      sku: 'ERG-CHAIR-01',
      category: 'Furniture',
      price: 299.99,
      oldPrice: 399.99,
      stock: 12,
      status: 'Active',
      image: this.getPlaceholderImage('Furniture', 'CH'),
    },
    {
      id: 8,
      name: 'Smart Watch Series 5',
      sku: 'SW-S5-BLACK',
      category: 'Electronics',
      price: 199.99,
      oldPrice: 249.99,
      stock: 30,
      status: 'Active',
      image: this.getPlaceholderImage('Electronics', 'SW'),
    },
    {
      id: 9,
      name: 'Portable SSD 1TB',
      sku: 'PSSD-1TB',
      category: 'Electronics',
      price: 129.99,
      oldPrice: null,
      stock: 60,
      status: 'Draft',
      image: this.getPlaceholderImage('Electronics', 'SS'),
    },
    {
      id: 10,
      name: 'Noise Cancelling Earbuds',
      sku: 'NC-EARBUDS',
      category: 'Electronics',
      price: 149.99,
      oldPrice: 179.99,
      stock: 90,
      status: 'Active',
      image: this.getPlaceholderImage('Electronics', 'EB'),
    },
  ];

  // Filter & Search
  searchTerm: string = '';
  selectedCategory: string = '';
  categories: string[] = [
    'All',
    'Electronics',
    'Accessories',
    'Furniture',
    'Clothing',
    'Books',
  ];

  // Sorting
  sortField: string = 'name';
  sortDirection: 'asc' | 'desc' = 'asc';

  // Pagination
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 1;

  // Selection
  selectedProducts: Product[] = [];
  allSelected: boolean = false;

  // Modal
  showProductModal: boolean = false;
  editingProduct: Product | null = null;
  isNewProduct: boolean = false;

  // Filtered products
  filteredProducts: Product[] = [];
  paginatedProducts: Product[] = [];

  constructor() {}

  ngOnInit(): void {
    this.products.forEach((p) => (p.selected = false));
    this.filteredProducts = [...this.products];
    this.updatePagination();
  }

  // Helper untuk gambar placeholder
  getPlaceholderImage(category: string, text: string): string {
    const colors: { [key: string]: string } = {
      Electronics: '3b82f6',
      Accessories: '10b981',
      Furniture: 'f59e0b',
      Clothing: 'ef4444',
      Books: '8b5cf6',
    };

    const color = colors[category] || '6b7280';
    return `https://via.placeholder.com/48/${color}/ffffff?text=${text}`;
  }

  // Filtering
  applyFilters(): void {
    let filtered = [...this.products];

    // Search filter
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase().trim();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.sku.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term)
      );
    }

    // Category filter
    if (this.selectedCategory && this.selectedCategory !== 'All') {
      filtered = filtered.filter((p) => p.category === this.selectedCategory);
    }

    this.filteredProducts = filtered;
    this.currentPage = 1;
    this.updatePagination();
  }

  onSearch(): void {
    this.applyFilters();
  }

  // Sorting
  sortBy(field: string): void {
    if (this.sortField === field) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortDirection = 'asc';
    }

    this.filteredProducts.sort((a: any, b: any) => {
      let aValue = a[field];
      let bValue = b[field];

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return this.sortDirection === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return this.sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
      }

      return 0;
    });

    this.updatePagination();
  }

  // Pagination
  updatePagination(): void {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedProducts = this.filteredProducts.slice(startIndex, endIndex);
    this.totalPages = Math.ceil(
      this.filteredProducts.length / this.itemsPerPage
    );
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagination();
    }
  }

  onItemsPerPageChange(): void {
    this.currentPage = 1;
    this.updatePagination();
  }

  // Selection
  toggleSelectAll(event: any): void {
    const checked = event.target.checked;
    this.allSelected = checked;

    this.paginatedProducts.forEach((product) => {
      product.selected = checked;
    });

    this.updateSelectedProducts();
  }

  toggleProductSelection(product: Product): void {
    product.selected = !product.selected;
    this.updateSelectedProducts();
  }

  updateSelectedProducts(): void {
    this.selectedProducts = this.products.filter((p) => p.selected);
    this.allSelected =
      this.paginatedProducts.length > 0 &&
      this.paginatedProducts.every((p) => p.selected);
  }

  // Product Actions
  viewProduct(product: Product): void {
    console.log('View product:', product);
    alert(
      `Viewing: ${product.name}\nPrice: $${product.price}\nStock: ${product.stock}`
    );
  }

  editProduct(product: Product): void {
    this.isNewProduct = false; // ❗ Tambahkan ini
    this.editingProduct = { ...product };
    this.showProductModal = true;
  }

  deleteProduct(product: Product): void {
    if (confirm(`Are you sure you want to delete "${product.name}"?`)) {
      const index = this.products.findIndex((p) => p.id === product.id);
      if (index > -1) {
        this.products.splice(index, 1);
        this.applyFilters();
        alert(`Product "${product.name}" deleted successfully!`);
      }
    }
  }

  bulkDelete(): void {
    if (this.selectedProducts.length === 0) return;

    if (confirm(`Delete ${this.selectedProducts.length} selected products?`)) {
      const idsToDelete = this.selectedProducts.map((p) => p.id);
      this.products = this.products.filter((p) => !idsToDelete.includes(p.id));
      this.selectedProducts = [];
      this.applyFilters();
      alert(`${idsToDelete.length} products deleted successfully!`);
    }
  }

  duplicateProduct(product: Product): void {
    const newProduct = {
      ...product,
      id: Math.max(...this.products.map((p) => p.id)) + 1,
      sku: product.sku + '-COPY',
      name: product.name + ' (Copy)',
      selected: false,
    };
    this.products.unshift(newProduct);
    this.applyFilters();
    alert(`Product "${product.name}" duplicated successfully!`);
  }

  archiveProduct(product: Product): void {
    product.status = 'Inactive';
    alert(`Product "${product.name}" has been archived.`);
  }

  exportProduct(product: Product): void {
    const data = {
      name: product.name,
      sku: product.sku,
      category: product.category,
      price: product.price,
      stock: product.stock,
      status: product.status,
    };
    console.log('Exporting product data:', data);
    alert(`Exporting "${product.name}"... Check console for data.`);
  }

  // Modal
  addProduct(): void {
    this.isNewProduct = true; // ❗ Tambahkan ini
    this.editingProduct = {
      id: Math.max(...this.products.map((p) => p.id)) + 1,
      name: 'New Product',
      sku: 'SKU-' + Date.now(),
      category: 'Electronics',
      price: 0,
      oldPrice: null,
      stock: 0,
      status: 'Draft',
      image: this.getPlaceholderImage('Electronics', 'NP'),
      selected: false,
    };
    this.showProductModal = true;
  }

  saveProduct(): void {
    if (!this.editingProduct) return; // ❗ Tambahkan guard clause

    if (this.isNewProduct) {
      // ❗ Gunakan flag isNewProduct
      // Add new product
      this.products.unshift({ ...this.editingProduct });
      alert('New product added successfully!');
    } else {
      // Update existing product
      const index = this.products.findIndex(
        (p) => p.id === this.editingProduct!.id
      );
      if (index > -1) {
        this.products[index] = { ...this.editingProduct };
        alert(`Product "${this.editingProduct.name}" updated successfully!`);
      }
    }

    this.closeModal();
    this.applyFilters();
  }

  closeModal(): void {
  this.showProductModal = false;
  this.editingProduct = null;
  this.isNewProduct = false;  // ❗ Reset flag
}

  // Utility
  getStockPercentage(product: Product): number {
    const maxStock = 200;
    return Math.min((product.stock / maxStock) * 100, 100);
  }

  refreshProducts(): void {
    this.applyFilters();
    alert('Products list refreshed!');
  }

  exportProducts(): void {
    const exportData = this.filteredProducts.map((p) => ({
      Name: p.name,
      SKU: p.sku,
      Category: p.category,
      Price: `$${p.price.toFixed(2)}`,
      Stock: p.stock,
      Status: p.status,
    }));
    console.log('Exporting all products:', exportData);
    alert(`Exporting ${exportData.length} products... Check console for data.`);
  }

  toggleColumnVisibility(): void {
    alert('Column visibility options would appear here.');
  }

  printTable(): void {
    window.print();
  }
}
