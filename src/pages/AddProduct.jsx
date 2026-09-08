import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import ProductForm from '../components/product/ProductForm';
import Button from '../components/common/Button';
import { ArrowLeft } from 'lucide-react';

export default function AddProduct({ addProduct }) {
  const navigate = useNavigate();

  const handleSubmit = (productData) => {
    addProduct(productData);
    navigate('/products');
  };

  return (
    <DashboardLayout>
      <div className="mb-6 flex items-center gap-4">
        <Button variant="ghost" onClick={() => navigate('/products')} className="p-2">
          <ArrowLeft size={20} />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Add New Product</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Fill in the details to create a new product.</p>
        </div>
      </div>
      <ProductForm onSubmit={handleSubmit} onCancel={() => navigate('/products')} />
    </DashboardLayout>
  );
}
