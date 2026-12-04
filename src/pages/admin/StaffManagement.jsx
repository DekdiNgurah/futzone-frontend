import { Link } from 'react-router-dom';

export default function StaffManagement() {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Manajemen Staff (Hanya Super Admin yang bisa melihat ini)</h1>
      <Link to="/admin/dashboard">Kembali ke Dashboard</Link>
    </div>
  );
}