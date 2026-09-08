import React from 'react';
import Button from './Button';

export default function Filters({ filters, onFilterChange, onClear }) {
  const categories = ['All', 'Electronics', 'Clothing', 'Shoes', 'Accessories'];
  const statuses = ['All', 'Active', 'Out of Stock'];
  const prices = ['All Prices', 'Under $50', '$50 - $100', '$100 - $500', 'Above $500'];
  const sortOptions = [
    { label: 'Default', value: 'default' },
    { label: 'Name A-Z', value: 'name-asc' },
    { label: 'Name Z-A', value: 'name-desc' },
    { label: 'Price Low to High', value: 'price-asc' },
    { label: 'Price High to Low', value: 'price-desc' },
    { label: 'Stock Low to High', value: 'stock-asc' },
    { label: 'Stock High to Low', value: 'stock-desc' },
  ];

  return (
    <div className="flex flex-col gap-4 p-4 mb-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {/* Category Filter */}
        <div>
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
          <select
            value={filters.category}
            onChange={(e) => onFilterChange('category', e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          >
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
          <select
            value={filters.status}
            onChange={(e) => onFilterChange('status', e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          >
            {statuses.map(status => <option key={status} value={status}>{status}</option>)}
          </select>
        </div>

        {/* Price Filter */}
        <div>
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Price</label>
          <select
            value={filters.price}
            onChange={(e) => onFilterChange('price', e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          >
            {prices.map(price => <option key={price} value={price}>{price}</option>)}
          </select>
        </div>

        {/* Sort */}
        <div>
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Sort By</label>
          <select
            value={filters.sort}
            onChange={(e) => onFilterChange('sort', e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          >
            {sortOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
          </select>
        </div>
      </div>
      
      <div className="flex justify-end">
        <Button variant="ghost" onClick={onClear} className="text-sm">
          Clear Filters
        </Button>
      </div>
    </div>
  );
}
