import { Link } from 'react-router-dom';

export default function UnauthorizedPage() {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>403 - Akses Ditolak</h1>
      <p>Role Anda tidak memiliki izin untuk membuka halaman tersebut.</p>
      <Link to="/admin/dashboard">Kembali ke Dashboard</Link>
    </div>
  );
}