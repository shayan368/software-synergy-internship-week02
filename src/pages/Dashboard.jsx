import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Check, DollarSign, Package, X } from 'lucide-react';

export default function Dashboard({ products }) {
  
  const stats = useMemo(() => {
    const total = products.length;
    const active = products.filter(p => p.status === 'Active').length;
    const outOfStock = products.filter(p => p.status === 'Out of Stock').length;
    const totalValue = products.reduce((acc, p) => acc + (p.price * p.stock), 0);

    return [
      {
        title: "Total Products",
        value: total,
        icon: <Package className="text-blue-600 dark:text-blue-400" />,
        bgColor: "bg-blue-100 dark:bg-blue-900/30"
      },
      {
        title: "Active Products",
        value: active,
        icon: <Check className="text-green-600 dark:text-green-400" />,
        bgColor: "bg-green-100 dark:bg-green-900/30"
      },
      {
        title: "Out of Stock",
        value: outOfStock,
        icon: <X className="text-red-600 dark:text-red-400" />,
        bgColor: "bg-red-100 dark:bg-red-900/30"
      },
      {
        title: "Total Value",
        value: `$${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        icon: <DollarSign className="text-amber-600 dark:text-amber-400" />,
        bgColor: "bg-amber-100 dark:bg-amber-900/30"
      },
    ];
  }, [products]);

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
          Product Management
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Overview of your product inventory.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  {stat.title}
                </p>
                <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </p>
              </div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.bgColor}`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-8 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Welcome to ProductHub
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl">
          Manage your products, inventory, pricing, and status from the Products section. 
          Keep track of your entire catalog efficiently.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center justify-center rounded-lg bg-gray-900 dark:bg-white px-5 py-2.5 text-sm font-medium text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
        >
          Manage Products
        </Link>
      </div>
    </DashboardLayout>
  );
}