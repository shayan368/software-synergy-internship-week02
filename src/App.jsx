import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import { useProducts } from "./hooks/useProducts";

function App() {
  const { products, addProduct, updateProduct, deleteProduct, deleteMultipleProducts } = useProducts();



  return (
    // Providing toggleTheme globally would be better via Context, 
    // but for simplicity we can pass it down if needed, or just emit custom events.
    // Given the structure, we can just intercept clicks on a toggle in Header by passing it,
    // but since we don't have App wrapping Layout directly in a unified way (DashboardLayout is inside pages),
    // we can use a simpler approach: a custom hook in Header.
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard products={products} />} />
        <Route path="/products" element={
          <Products 
            products={products} 
            deleteProduct={deleteProduct} 
            deleteMultipleProducts={deleteMultipleProducts} 
          />
        } />
        <Route path="/products/add" element={<AddProduct addProduct={addProduct} />} />
        <Route path="/products/:id/edit" element={<EditProduct products={products} updateProduct={updateProduct} />} />
        <Route path="/products/:id" element={<ProductDetailsPage products={products} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
