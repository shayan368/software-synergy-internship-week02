import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import ProductForm from '../components/product/ProductForm';
import Button from '../components/common/Button';
import { ArrowLeft } from 'lucide-react';

export default function EditProduct({ products, updateProduct }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const foundProduct = products.find(p => p.id === Number(id));
    if (foundProduct) {
      setProduct(foundProduct);
    } else {
      navigate('/products');
    }
  }, [id, products, navigate]);

  const handleSubmit = (productData) => {
    updateProduct(Number(id), productData);
    navigate('/products');
  };

  if (!product) return null;

  return (
    <DashboardLayout>
      <div className="mb-6 flex items-center gap-4">
        <Button variant="ghost" onClick={() => navigate('/products')} className="p-2">
          <ArrowLeft size={20} />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Product</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Update the details for this product.</p>
        </div>
      </div>
      <ProductForm initialData={product} onSubmit={handleSubmit} onCancel={() => navigate('/products')} />
    </DashboardLayout>
  );
}
