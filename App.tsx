
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import CustomerMenu from './components/CustomerMenu';
import AdminDashboard from './components/AdminDashboard';
import AdminLogin from './components/AdminLogin';
import { MenuItem, Order } from './types';
import { INITIAL_ITEMS } from './constants';

const DEFAULT_BG = 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80';

const App: React.FC = () => {
  const [items, setItems] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('restaurant_menu_items');
    return saved ? JSON.parse(saved) : INITIAL_ITEMS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('restaurant_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [background, setBackground] = useState<string>(() => {
    return localStorage.getItem('restaurant_app_bg') || DEFAULT_BG;
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('is_admin_logged_in') === 'true';
  });

  // مزامنة البيانات عند التغيير في تبويبات أخرى (Cross-tab sync)
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'restaurant_menu_items' && e.newValue) {
        setItems(JSON.parse(e.newValue));
      }
      if (e.key === 'restaurant_orders' && e.newValue) {
        setOrders(JSON.parse(e.newValue));
      }
      if (e.key === 'restaurant_app_bg' && e.newValue) {
        setBackground(e.newValue);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  useEffect(() => {
    localStorage.setItem('restaurant_menu_items', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem('restaurant_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('restaurant_app_bg', background);
    // تحديث خلفية الـ HTML مباشرة
    const bgElement = document.querySelector('.app-bg') as HTMLElement;
    if (bgElement) {
      bgElement.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.85)), url('${background}')`;
    }
  }, [background]);

  const updateItems = (newItems: MenuItem[]) => {
    setItems(newItems);
  };

  const addOrder = (order: Order) => {
    setOrders(prev => [...prev, order]);
  };

  const login = () => {
    setIsAuthenticated(true);
    sessionStorage.setItem('is_admin_logged_in', 'true');
  };

  const logout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('is_admin_logged_in');
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<CustomerMenu items={items} onOrderComplete={addOrder} />} />
        <Route 
          path="/admin/login" 
          element={
            isAuthenticated ? <Navigate to="/admin" /> : <AdminLogin onLogin={login} />
          } 
        />
        <Route 
          path="/admin" 
          element={
            isAuthenticated ? (
              <AdminDashboard 
                items={items} 
                orders={orders}
                background={background}
                onUpdateItems={updateItems} 
                onUpdateBackground={setBackground}
                onLogout={logout} 
              />
            ) : (
              <Navigate to="/admin/login" />
            )
          } 
        />
      </Routes>
    </Router>
  );
};

export default App;
