import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  CheckCircle2,
  Calendar,
  Wallet,
  QrCode,
  Sparkles,
  ArrowUpRight,
  Users,
  Eye,
} from 'lucide-react';
import useAuthStore from '../../store/useAuthStore';

export default function AdminDashboard() {
  const { user } = useAuthStore();
  const isSuperAdmin = user?.role === 'super_admin';
  const [quickCode, setQuickCode] = useState('');

  // Data placeholder sementara sebelum endpoint statistik & booking dihubungkan
  const pendingBookings = [
    {
      id: 1,
      code: 'FTS-20261201-001',
      customer: 'Budi Santoso (Garuda FC)',
      field: 'Lapangan A - Sintetis',
      schedule: '01 Des 2026 | 19:00 - 21:00',
      total: 'Rp 300.000',
      status: 'pending',
    },
    {
      id: 2,
      code: 'FTS-20261201-002',
      customer: 'Agus Pratama (Buleleng Utd)',
      field: 'Lapangan B - Vinyl',
      schedule: '01 Des 2026 | 20:00 - 22:00',
      total: 'Rp 260.000',
      status: 'pending',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
            Ringkasan Operasional
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            Selamat bertugas, <span className="font-semibold text-zinc-800">{user?.name}</span>.
          </p>
        </div>

        {/* Quick Check-in Ticket Widget (Akses Bersama: Staff & Super Admin) */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert(`Mengecek kode tiket: ${quickCode}`);
          }}
          className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-zinc-200 shadow-xs"
        >
          <QrCode className="w-4 h-4 text-zinc-400 ml-2" />
          <input
            type="text"
            placeholder="Kode Booking (FTS-...)"
            value={quickCode}
            onChange={(e) => setQuickCode(e.target.value)}
            className="text-sm px-2 py-1.5 outline-none w-44 uppercase"
          />
          <button
            type="submit"
            className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors"
          >
            Validasi Tiket
          </button>
        </form>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-xl border border-zinc-200">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="text-xs font-medium uppercase">Menunggu Verifikasi</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-bold mt-2">4 Pesanan</p>
          <p className="text-xs text-amber-600 mt-1">Perlu cek bukti transfer</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-zinc-200">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="text-xs font-medium uppercase">Jadwal Main Hari Ini</span>
            <Calendar className="w-4 h-4 text-emerald-700" />
          </div>
          <p className="text-2xl font-bold mt-2">12 Sesi</p>
          <p className="text-xs text-zinc-500 mt-1">Dari 3 lapangan aktif</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-zinc-200">
          <div className="flex items-center justify-between text-zinc-500">
            <span className="text-xs font-medium uppercase">Tiket Sudah Check-in</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
          </div>
          <p className="text-2xl font-bold mt-2">7 / 12</p>
          <p className="text-xs text-zinc-500 mt-1">Tim sudah hadir di lokasi</p>
        </div>

        {/* Kartu Khusus Super Admin: Omzet */}
        {isSuperAdmin ? (
          <div className="bg-emerald-700 text-white p-5 rounded-xl shadow-xs">
            <div className="flex items-center justify-between text-emerald-100">
              <span className="text-xs font-medium uppercase">Pendapatan Bulan Ini</span>
              <Wallet className="w-4 h-4" />
            </div>
            <p className="text-2xl font-bold mt-2">Rp 8.450.000</p>
            <p className="text-xs text-emerald-200 mt-1">Khusus tampilan Super Admin</p>
          </div>
        ) : (
          <div className="bg-white p-5 rounded-xl border border-zinc-200">
            <div className="flex items-center justify-between text-zinc-500">
              <span className="text-xs font-medium uppercase">Status Shift</span>
              <Users className="w-4 h-4 text-zinc-700" />
            </div>
            <p className="text-2xl font-bold mt-2 text-emerald-700">Aktif</p>
            <p className="text-xs text-zinc-500 mt-1">Akses Operasional Staff</p>
          </div>
        )}
      </div>

      {/* Banner Eksklusif Super Admin (AI Insight & Manajemen Staff) */}
      {isSuperAdmin && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white p-6 rounded-xl border border-zinc-200 flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>MODUL AI INSIGHT</span>
              </div>
              <h3 className="font-bold text-base">Analisis Okupansi & Rekomendasi Promo</h3>
              <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                Tarik analisis cerdas berdasarkan rentang periode penyewaan untuk mendeteksi jam sepi dan strategi peningkatan booking.
              </p>
            </div>
            <Link
              to="/admin/insights"
              className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold bg-zinc-900 text-white px-3.5 py-2 rounded-lg hover:bg-zinc-800"
            >
              <span>Buka AI</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="bg-white p-6 rounded-xl border border-zinc-200 flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md mb-2">
                <Users className="w-3.5 h-3.5" />
                <span>KONTROL AKSES STAFF</span>
              </div>
              <h3 className="font-bold text-base">Manajemen Akun & Status Staff</h3>
              <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                Kelola akun petugas lapangan, tambah operator baru, atau nonaktifkan akses staff secara langsung.
              </p>
            </div>
            <Link
              to="/admin/staff"
              className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold bg-zinc-900 text-white px-3.5 py-2 rounded-lg hover:bg-zinc-800"
            >
              <span>Kelola Staff</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* Tabel Antrean Verifikasi Booking (Akses Bersama: Staff & Super Admin) */}
      <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
        <div className="p-5 border-b border-zinc-200 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-base">Antrean Verifikasi Pembayaran</h2>
            <p className="text-xs text-zinc-500">
              Pesanan terbaru yang membutuhkan pengecekan bukti transfer.
            </p>
          </div>
          <Link
            to="/admin/bookings"
            className="text-xs font-semibold text-emerald-700 hover:underline"
          >
            Lihat Semua Booking →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 text-zinc-500 text-xs uppercase border-b border-zinc-200">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Kode Booking</th>
                <th className="px-5 py-3.5 font-semibold">Pemesan / Tim</th>
                <th className="px-5 py-3.5 font-semibold">Lapangan & Jadwal</th>
                <th className="px-5 py-3.5 font-semibold">Total</th>
                <th className="px-5 py-3.5 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {pendingBookings.map((item) => (
                <tr key={item.id} className="hover:bg-zinc-50">
                  <td className="px-5 py-4 font-mono text-xs font-semibold text-emerald-700">
                    {item.code}
                  </td>
                  <td className="px-5 py-4 font-medium">{item.customer}</td>
                  <td className="px-5 py-4">
                    <div className="font-medium text-zinc-800">{item.field}</div>
                    <div className="text-xs text-zinc-500">{item.schedule}</div>
                  </td>
                  <td className="px-5 py-4 font-semibold">{item.total}</td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      to="/admin/bookings"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-zinc-300 hover:bg-zinc-100"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Cek Bukti</span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}