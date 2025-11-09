import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import NotFound from './pages/NotFound';
import Contact from './pages/Contact';
import About from './pages/About';
import Home from './pages/Home';
import Product from './pages/Product';
import ProductList from './components/ProductList';
import CartPage from './pages/Cart'; // <-- ОБОВ'ЯЗКОВО: імпорт сторінки корзини

// Проводники контексту
import { ProductProvider } from './context/ProductContext';
import { CartProvider } from './context/CartContext'; // <-- якщо ще не додали

import Layout from './layouts/Layout';
import AuthLayout from './layouts/AuthLayout';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import AdminPage from './pages/AdminPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/contact', element: <Contact /> },
      { path: '/products', element: <ProductList /> },
      { path: '/products/:id', element: <Product /> },
      { path: '/cart', element: <CartPage /> }, // <-- маршрут корзини
      { path: '*', element: <NotFound /> }
    ]
  },
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> }
    ]
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute>
        <AdminPage />
      </ProtectedRoute>
    )
  }
]);

function App() {
  return (
    <ProductProvider>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </ProductProvider>
  );
}

export default App;
