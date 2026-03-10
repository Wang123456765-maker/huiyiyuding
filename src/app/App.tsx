import { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { ProductList } from './components/ProductList';
import { ProductDetail } from './components/ProductDetail';
import { SupplierManagement } from './components/SupplierManagement';
import { OrderManagement } from './components/OrderManagement';
import { PromotionManagement } from './components/PromotionManagement';
import { PermissionsManagement } from './components/PermissionsManagement';
import { Settings } from './components/Settings';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [pageData, setPageData] = useState<any>(null);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleNavigate = (page: string, data?: any) => {
    setCurrentPage(page);
    setPageData(data);
    // 滚动到顶部
    window.scrollTo(0, 0);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'dashboard' && <Dashboard onNavigate={handleNavigate} />}
        {currentPage === 'products' && (
          <ProductList onNavigate={handleNavigate} initialFilter={pageData} />
        )}
        {currentPage === 'product-detail' && (
          <ProductDetail onNavigate={handleNavigate} productId={pageData?.id} />
        )}
        {currentPage === 'product-new' && (
          <ProductDetail onNavigate={handleNavigate} />
        )}
        {currentPage === 'suppliers' && <SupplierManagement onNavigate={handleNavigate} />}
        {currentPage === 'orders' && <OrderManagement />}
        {currentPage === 'promotions' && <PromotionManagement />}
        {currentPage === 'permissions' && <PermissionsManagement />}
        {currentPage === 'settings' && <Settings />}
      </main>
    </div>
  );
}

export default App;
