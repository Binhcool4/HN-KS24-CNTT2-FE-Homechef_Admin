// HOAN_THIEN: dựng bố cục trang và khai báo các route theo đề (Mục 4.1, 4.2, 4.3).
import { Navigate, Route, Routes } from 'react-router-dom';
import { ToastProvider } from "./context/ToastContext";
import Layout from "./components/Layout";
import ProductListPage from "./pages/ProductListPage";
import ProductNewPage from './pages/ProductNewPage';
import ProductEditPage from './pages/ProductEditPage';

// Xoá đoạn return bên dưới khi bắt đầu làm bài.
export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/products" replace />} />
          <Route path="products" element={<ProductListPage />} />
          <Route path="products/new" element={<ProductNewPage />} />
          <Route path="products/:id/edit" element={<ProductEditPage />} />
          <Route path="*" element={<Navigate to="/products" replace />} />
        </Route>
      </Routes>
    </ToastProvider>
  );
}
