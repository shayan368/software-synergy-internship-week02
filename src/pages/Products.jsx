import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import ProductTable from '../components/product/ProductTable';
import SearchBar from '../components/common/SearchBar';
import Filters from '../components/common/Filters';
import Pagination from '../components/common/Pagination';
import Button from '../components/common/Button';
import ConfirmationModal from '../components/common/ConfirmationModal';
import { exportToCSV } from '../utils/csvExport';
import { Download, Trash2, Plus } from 'lucide-react';

export default function Products({ products, deleteProduct, deleteMultipleProducts }) {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    category: 'All',
    status: 'All',
    price: 'All Prices',
    sort: 'default'
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  
  const [selectedIds, setSelectedIds] = useState([]);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, id: null });
  const [bulkDeleteModal, setBulkDeleteModal] = useState(false);

  // Filtering and Sorting Logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // 1. Search (name, category, id)
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q) ||
        p.id.toString().includes(q)
      );
    }

    // 2. Category
    if (filters.category !== 'All') {
      result = result.filter(p => p.category === filters.category);
    }

    // 3. Status
    if (filters.status !== 'All') {
      result = result.filter(p => p.status === filters.status);
    }

    // 4. Price
    if (filters.price !== 'All Prices') {
      result = result.filter(p => {
        if (filters.price === 'Under $50') return p.price < 50;
        if (filters.price === '$50 - $100') return p.price >= 50 && p.price <= 100;
        if (filters.price === '$100 - $500') return p.price >= 100 && p.price <= 500;
        if (filters.price === 'Above $500') return p.price > 500;
        return true;
      });
    }

    // 5. Sorting
    switch (filters.sort) {
      case 'name-asc':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'stock-asc':
        result.sort((a, b) => a.stock - b.stock);
        break;
      case 'stock-desc':
        result.sort((a, b) => b.stock - a.stock);
        break;
      default:
        // Default sort by id
        result.sort((a, b) => a.id - b.id);
        break;
    }

    return result;
  }, [products, search, filters]);

  // Reset page to 1 when filters change
  useMemo(() => {
    setCurrentPage(1);
  }, [search, filters]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setSearch('');
    setFilters({
      category: 'All',
      status: 'All',
      price: 'All Prices',
      sort: 'default'
    });
  };

  // Selection Logic
  const handleSelectId = (id, checked) => {
    setSelectedIds(prev => checked ? [...prev, id] : prev.filter(i => i !== id));
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedIds(currentProducts.map(p => p.id));
    } else {
      setSelectedIds([]);
    }
  };

  // Deletion Logic
  const confirmDelete = () => {
    if (deleteModal.id) {
      deleteProduct(deleteModal.id);
      setSelectedIds(prev => prev.filter(i => i !== deleteModal.id));
    }
    setDeleteModal({ isOpen: false, id: null });
  };

  const confirmBulkDelete = () => {
    deleteMultipleProducts(selectedIds);
    setSelectedIds([]);
    setBulkDeleteModal(false);
  };

  return (
    <DashboardLayout>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Products</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Manage your product inventory.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {selectedIds.length > 0 && (
            <Button variant="danger" onClick={() => setBulkDeleteModal(true)}>
              <Trash2 size={16} className="mr-2" /> Delete Selected ({selectedIds.length})
            </Button>
          )}
          <Button variant="secondary" onClick={() => exportToCSV(filteredProducts)}>
            <Download size={16} className="mr-2" /> Export CSV
          </Button>
          <Link to="/products/add">
            <Button>
              <Plus size={16} className="mr-2" /> Add Product
            </Button>
          </Link>
        </div>
      </div>

      <div className="mb-4">
        <SearchBar value={search} onChange={setSearch} />
      </div>

      <Filters filters={filters} onFilterChange={handleFilterChange} onClear={handleClearFilters} />

      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-gray-500 dark:text-gray-400 mb-4">No products found matching your criteria.</p>
          <div className="flex gap-4">
            <Button variant="secondary" onClick={handleClearFilters}>Clear Filters</Button>
            <Link to="/products/add">
              <Button>Add Product</Button>
            </Link>
          </div>
        </div>
      ) : (
        <>
          <ProductTable 
            products={currentProducts} 
            selectedIds={selectedIds}
            onSelectId={handleSelectId}
            onSelectAll={handleSelectAll}
            onDeleteClick={(id) => setDeleteModal({ isOpen: true, id })}
          />
          <Pagination 
            currentPage={currentPage} 
            totalPages={totalPages} 
            onPageChange={setCurrentPage} 
          />
        </>
      )}

      {/* Single Delete Modal */}
      <ConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, id: null })}
        onConfirm={confirmDelete}
        title="Delete Product"
        message="Are you sure you want to delete this product? This action cannot be undone."
      />

      {/* Bulk Delete Modal */}
      <ConfirmationModal
        isOpen={bulkDeleteModal}
        onClose={() => setBulkDeleteModal(false)}
        onConfirm={confirmBulkDelete}
        title="Delete Multiple Products"
        message={`Are you sure you want to delete ${selectedIds.length} products? This action cannot be undone.`}
      />

    </DashboardLayout>
  );
}