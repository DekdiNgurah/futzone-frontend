import { useEffect } from 'react'; 
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import useAuthStore from './store/useAuthStore';
import ProtectedRoute from './components/ProtectedRoute';
import AdminLayout from './layouts/AdminLayouts';

// Halaman sementara (placeholder) untuk tes Auth & Authorization
import Frontpage from './pages/Frontpage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import StaffManagement from './pages/admin/StaffManagement';
import UnauthorizedPage from './pages/UnauthorizedPage';

export default function App() {
  const fetchMe = useAuthStore((state) => state.fetchMe);

  useEffect(() => {
    fetchMe();
  }, [fetchMe]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Frontpage (Tanpa Login) */}
        <Route path="/" element={<Frontpage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin/unauthorized" element={<UnauthorizedPage />} />

        {/* Protected: Super Admin & Staff */}
        <Route element={<ProtectedRoute allowedRoles={['super_admin', 'staff']} />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            {/* Rute operasional bersama lainnya nanti ditaruh di sini */}
          </Route>
        </Route>

        {/* Protected: Khusus Super Admin */}
        <Route element={<ProtectedRoute allowedRoles={['super_admin']} />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin/staff" element={<StaffManagement />} />
            {/* Rute khusus super admin lainnya (fields, insights) nanti ditaruh di sini */}
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}