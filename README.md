# Product Management Dashboard

A modern, responsive Product Management Dashboard built as an internship task. This dashboard allows users to manage a product inventory with features like searching, filtering, sorting, pagination, and full CRUD capabilities. 

## Features

1. **Product List**: View all products in a data table with pagination (10 items per page).
2. **Search**: Instantly search products by Name, Category, or ID.
3. **Filters**: Filter products by Category, Status (Active/Out of Stock), and Price range. All filters work together.
4. **Sorting**: Sort products by Name (A-Z/Z-A), Price (Low-High/High-Low), and Stock (Low-High/High-Low).
5. **Add & Edit Product**: Forms with comprehensive validation rules.
6. **Product Details**: Dedicated page to view extensive details about a single product.
7. **Delete & Bulk Delete**: Remove single or multiple products with a confirmation modal to prevent accidental data loss.
8. **Dashboard Stats**: Real-time calculated statistics (Total Products, Active, Out of Stock, Inventory Value).
9. **Persistence**: All data operations (Add, Edit, Delete) persist across page reloads using `localStorage`.
10. **Export to CSV**: Download the currently filtered list of products as a `.csv` file.
11. **Dark/Light Mode**: Full theming support with a toggle in the header.
12. **Responsive Design**: Mobile, tablet, and desktop-friendly layout (e.g., sliding sidebar, responsive grids, horizontally scrollable tables).

## Tech Stack

* **React 19**
* **Vite**
* **Tailwind CSS v4**
* **React Router v7**
* **Lucide React** (Icons)
* **LocalStorage** (Data persistence)

## Installation

```bash
npm install
```

## Run

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── common/         # Reusable UI components (Button, Input, Pagination, Filters, etc.)
│   ├── layout/         # Layout wrappers (Sidebar, Header, DashboardLayout)
│   └── product/        # Product-specific components (ProductTable, ProductForm)
├── data/
│   └── products.js     # Mock initial data fallback
├── hooks/
│   └── useProducts.js  # Custom hook for localStorage & state management
├── pages/              # Route entry points (Dashboard, Products, Add, Edit, Details)
├── utils/
│   └── csvExport.js    # Utility for CSV generation
├── App.jsx             # App routes and global state hook
└── main.jsx            # Entry point
```

## Features Explanation

* **State Management & Persistence**: A custom hook `useProducts` reads from `localStorage` on initial load. If empty, it falls back to the mock data. Every modification (add, update, delete) updates both React state and `localStorage` to ensure persistence.
* **Search & Filters**: Implemented using `useMemo` in the `Products` page. The app chains filtering criteria (search -> category -> status -> price) and finally applies the selected sort order, returning a derived array of products.
* **Form Validation**: The `ProductForm` component handles validation manually before submission. It ensures names meet length requirements, URLs are valid, prices/stocks are positive numbers, and required fields are filled.
* **Pagination**: Calculates `totalPages` based on the filtered result set. Changing any filter automatically resets the page to `1`.
* **Dark Mode**: Managed in `App.jsx` and `Header.jsx`. It checks `localStorage` or OS preferences, applies a `.dark` class to the HTML root, and utilizes Tailwind's `dark:` modifier classes across all components.

## Internship Task

This project was created to fulfill the requirements of the "Task 02: Product Management Dashboard" internship assignment.

Live demo : https://software-synergy-internship-week02.vercel.app/
