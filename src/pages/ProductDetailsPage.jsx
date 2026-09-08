import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import Button from '../components/common/Button';
import { ArrowLeft, Edit } from 'lucide-react';

export default function ProductDetailsPage({ products }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center min-h-[50vh]">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Product not found</h2>
          <Button onClick={() => navigate('/products')}>Back to Products</Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate('/products')} className="p-2">
            <ArrowLeft size={20} />
          </Button>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Product Details</h1>
        </div>
        <Button onClick={() => navigate(`/products/${product.id}/edit`)}>
          <Edit size={16} className="mr-2" /> Edit Product
        </Button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/3 bg-gray-100 dark:bg-gray-700 flex items-center justify-center p-8">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full max-w-sm rounded-lg object-cover shadow-sm"
              onError={(e) => { 
                e.target.onerror = null;
                e.target.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22500%22%20height%3D%22500%22%3E%3Crect%20width%3D%22500%22%20height%3D%22500%22%20fill%3D%22%23cccccc%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%2224px%22%20fill%3D%22%23666666%22%3ENo%20Image%3C%2Ftext%3E%3C%2Fsvg%3E';
              }}
            />
          </div>
          <div className="p-8 md:w-2/3">
            <div className="uppercase tracking-wide text-sm text-blue-500 font-semibold mb-1">
              {product.category}
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">
              {product.name}
            </h2>
            
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 px-4 py-2 rounded-lg border border-gray-100 dark:border-gray-600">
                <span className="block text-xs text-gray-500 dark:text-gray-400">Price</span>
                <span className="text-lg font-bold text-gray-900 dark:text-white">${product.price.toFixed(2)}</span>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700/50 px-4 py-2 rounded-lg border border-gray-100 dark:border-gray-600">
                <span className="block text-xs text-gray-500 dark:text-gray-400">Stock</span>
                <span className="text-lg font-bold text-gray-900 dark:text-white">{product.stock} units</span>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700/50 px-4 py-2 rounded-lg border border-gray-100 dark:border-gray-600">
                <span className="block text-xs text-gray-500 dark:text-gray-400">Status</span>
                <span className={`inline-flex items-center mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  product.status === 'Active' 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                    : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                }`}>
                  {product.status}
                </span>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700/50 px-4 py-2 rounded-lg border border-gray-100 dark:border-gray-600">
                <span className="block text-xs text-gray-500 dark:text-gray-400">Product ID</span>
                <span className="text-lg font-bold text-gray-900 dark:text-white">#{product.id}</span>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Description</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                {product.description || "No description provided."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
