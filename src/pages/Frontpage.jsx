import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';

const initialCourts = [
  { id: 1, name: 'Lapangan 1', type: 'Sintetis FIFA', price: 'Rp 100.000', status: 'Terpakai', remaining: '1:26', endTime: '21:30' },
  { id: 2, name: 'Lapangan 2', type: 'Sintetis FIFA', price: 'Rp 100.000', status: 'Terpakai', remaining: '0:44', endTime: '20:55' },
  { id: 3, name: 'Lapangan 3', type: 'Vinyl', price: 'Rp 120.000', status: 'Tersedia', remaining: null, endTime: null },
  { id: 4, name: 'Lapangan 4', type: 'Vinyl', price: 'Rp 120.000', status: 'Tersedia', remaining: null, endTime: null },
  { id: 5, name: 'VIP Court A', type: 'Indoor VIP', price: 'Rp 150.000', status: 'Terpakai', remaining: '0:55', endTime: '21:10' },
  { id: 6, name: 'VIP Court B', type: 'Indoor VIP', price: 'Rp 150.000', status: 'Tersedia', remaining: null, endTime: null },
];

export default function Frontpage() {
  const user = useAuthStore((state) => state.user);
  const [courts] = useState(initialCourts);
  const [selectedCourt, setSelectedCourt] = useState('Lapangan 3');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [liveClock, setLiveClock] = useState('');

  const [bookingForm, setBookingForm] = useState({
    teamName: '',
    whatsapp: '',
    startTime: '21:00',
    duration: '1',
  });

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      setLiveClock(`${hours}:${minutes}`);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const openBookingModal = (courtName) => {
    if (courtName) setSelectedCourt(courtName);
    setIsModalOpen(true);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    alert(
      `Booking berhasil dikirim!\nLapangan: ${selectedCourt}\nTim: ${bookingForm.teamName}\nJam: ${bookingForm.startTime} (${bookingForm.duration} Jam)`
    );
    setIsModalOpen(false);
    setBookingForm({ teamName: '', whatsapp: '', startTime: '21:00', duration: '1' });
  };

  const regCourts = courts.slice(0, 4);
  const vipCourtB = courts[5];
  const vipCourtA = courts[4];

  return (
    <div className="bg-white text-slate-900 min-h-screen flex flex-col justify-between selection:bg-emerald-500 selection:text-white">
      {/* TOP HEADER */}
      <header className="w-full max-w-360 mx-auto px-6 md:px-10 pt-6 pb-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 md:gap-6">
          <Link to="/" className="flex items-center gap-2.5 select-none">
            <div className="w-11 h-11 rounded-xl bg-emerald-600 flex items-center justify-center shadow-md shadow-emerald-600/20">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7l4 3-1.5 4.5h-5L8 10l4-3z" />
              </svg>
            </div>
            <div className="leading-none">
              <span className="text-2xl font-extrabold tracking-wider text-emerald-700 block">FUTZONE</span>
              <span className="text-[10px] font-extrabold tracking-[0.2em] text-slate-400 uppercase">FUTSAL ARENA</span>
            </div>
          </Link>

          <div className="h-9 w-px bg-slate-200 hidden sm:block" />

          <div>
            <div className="inline-flex items-center gap-1.5 bg-slate-900 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              LIVE
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-wide text-slate-900 leading-none">
              SINGARAJA &bull; ARENA UTAMA
            </h1>
            <p className="text-xs font-semibold text-slate-400 tracking-wider uppercase mt-0.5">
              INDOOR &amp; VIP COURT &bull; BUKA 08:00 - 24:00 WITA
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-5 ml-auto">
          {user ? (
            <Link
              to="/admin/dashboard"
              className="text-xs md:text-sm font-bold text-slate-700 hover:text-emerald-700 px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-emerald-500 transition"
            >
              Dashboard Admin
            </Link>
          ) : (
            <Link
              to="/login"
              className="text-xs md:text-sm font-bold text-slate-600 hover:text-emerald-700 px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-emerald-500 transition"
            >
              Login Staff
            </Link>
          )}

          <button
            type="button"
            onClick={() => openBookingModal('Lapangan 3')}
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-xs md:text-sm px-4 md:px-5 py-3 rounded-xl shadow-lg shadow-emerald-600/25 transition cursor-pointer"
          >
            <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>Booking Sekarang</span>
          </button>

          <div className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-wider tabular-nums">
            {liveClock || '21:00'}
          </div>
        </div>
      </header>

      {/* MAIN CONTENT: DENAH LAPANGAN */}
      <main className="w-full max-w-360 mx-auto px-4 md:px-10 my-auto py-2">
        <div className="bg-slate-50/90 border border-slate-200/80 rounded-3xl p-4 md:p-7 shadow-sm">
          {/* BLOK DENAH ATAS: LAPANGAN 1 - 4 & VIP COURT B */}
          <div className="p-1.5 rounded-2xl bg-emerald-600 mb-5 shadow-inner">
            <div className="bg-emerald-950 rounded-xl grid grid-cols-1 lg:grid-cols-12 overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-emerald-800/70">
              {/* 4 Lapangan Reguler */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-emerald-800/70">
                {regCourts.map((court) => {
                  const isAvailable = court.status === 'Tersedia';
                  return (
                    <div
                      key={court.id}
                      onClick={() => isAvailable && openBookingModal(court.name)}
                      className={`p-4 flex flex-col justify-between min-h-58.75 ${
                        isAvailable
                          ? 'bg-emerald-950 hover:bg-emerald-900/70 cursor-pointer transition group'
                          : 'bg-linear-to-b from-emerald-900/60 to-emerald-950'
                      }`}
                    >
                      <div className="flex justify-center">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full transition ${
                            isAvailable
                              ? 'bg-slate-800 text-slate-200 group-hover:bg-emerald-400 group-hover:text-emerald-950'
                              : 'bg-emerald-500 text-emerald-950'
                          }`}
                        >
                          <span className="w-2 h-2 rounded-full bg-current" />
                          {court.name}
                        </span>
                      </div>

                      {isAvailable ? (
                        <div className="my-4 mx-auto w-full max-w-36.25 border-2 border-dashed border-emerald-500/60 group-hover:border-emerald-400 rounded-xl p-3 text-center transition">
                          <span className="text-xs font-bold text-emerald-400 uppercase block">TERSEDIA</span>
                          <span className="text-xl font-extrabold text-white block mt-1">{court.price}</span>
                          <span className="text-[11px] text-emerald-300/80 block">per jam &bull; {court.type}</span>
                        </div>
                      ) : (
                        <div className="my-4 mx-auto w-full max-w-35 bg-emerald-600/30 border border-emerald-400/40 rounded-xl p-3 text-center">
                          <span className="text-[10px] uppercase tracking-widest text-emerald-300 font-bold block">Sisa Waktu</span>
                          <span className="text-3xl font-extrabold text-white tracking-wider">{court.remaining}</span>
                          <span className="text-[11px] text-emerald-200 block mt-0.5">{court.type}</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-2 border-t border-emerald-800/60">
                        <span className={`text-[11px] font-extrabold uppercase ${isAvailable ? 'text-emerald-400' : 'text-amber-400'}`}>
                          {isAvailable ? 'KOSONG' : 'DIPAKAI'}
                        </span>
                        {isAvailable ? (
                          <span className="bg-emerald-500 text-emerald-950 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full group-hover:scale-105 transition">
                            + BOOKING
                          </span>
                        ) : (
                          <span className="bg-white text-slate-900 text-xs font-extrabold px-2.5 py-0.5 rounded-full">
                            {court.endTime}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* VIP COURT B (Kanan Atas) */}
              <div
                onClick={() => vipCourtB.status === 'Tersedia' && openBookingModal(vipCourtB.name)}
                className="lg:col-span-4 p-5 flex flex-col justify-between min-h-58.75 bg-linear-to-b from-emerald-800/50 to-emerald-950 hover:bg-emerald-900/60 transition cursor-pointer group"
              >
                <div className="flex justify-center">
                  <span className="inline-flex items-center gap-1.5 bg-emerald-400 text-emerald-950 text-xs font-extrabold px-3.5 py-1 rounded-full shadow">
                    <span className="w-2 h-2 rounded-full bg-emerald-950" />
                    {vipCourtB.name}
                  </span>
                </div>

                <div className="my-4 mx-auto border-2 border-dashed border-emerald-400/60 group-hover:border-emerald-300 bg-emerald-950/70 rounded-2xl px-7 py-4 text-center transition">
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 block">TERSEDIA</span>
                  <span className="text-2xl font-extrabold text-white tracking-wider block my-0.5">{vipCourtB.price}</span>
                  <span className="text-xs text-emerald-200">per jam &bull; Tribun + AC Lounge</span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-emerald-800/60">
                  <span className="text-xs font-extrabold uppercase text-emerald-400">KOSONG</span>
                  <span className="bg-emerald-400 text-emerald-950 text-xs font-extrabold px-3 py-1 rounded-full group-hover:scale-105 transition">
                    + BOOKING VIP
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* BLOK DENAH BAWAH: VIP COURT A + LOBBY + KANTIN */}
          <div className="p-1.5 rounded-2xl bg-emerald-600 shadow-inner">
            <div className="bg-emerald-950 rounded-xl grid grid-cols-1 lg:grid-cols-12 overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-emerald-800/70">
              {/* VIP COURT A */}
              <div className="lg:col-span-4 p-5 flex flex-col justify-between min-h-48.75 bg-linear-to-b from-emerald-800/50 to-emerald-950">
                <div className="flex justify-center">
                  <span className="inline-flex items-center gap-1.5 bg-emerald-400 text-emerald-950 text-xs font-extrabold px-3.5 py-1 rounded-full shadow">
                    <span className="w-2 h-2 rounded-full bg-emerald-950" />
                    {vipCourtA.name}
                  </span>
                </div>

                <div className="my-3 mx-auto bg-emerald-950/85 border border-emerald-400/50 rounded-2xl px-7 py-3 text-center">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300 block">Pertandingan Berlangsung</span>
                  <span className="text-4xl font-extrabold text-white tracking-wider block">{vipCourtA.remaining}</span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-emerald-800/60">
                  <span className="text-xs font-extrabold uppercase text-amber-400">DIPAKAI</span>
                  <span className="bg-white text-slate-900 text-xs font-extrabold px-3 py-1 rounded-full">
                    Selesai {vipCourtA.endTime}
                  </span>
                </div>
              </div>

              {/* LOBBY & LOCKER ROOM */}
              <div className="lg:col-span-5 p-6 flex flex-col items-center justify-center min-h-48.75 bg-emerald-950/90 text-center">
                <span className="text-xl font-extrabold tracking-[0.25em] text-emerald-700/80 uppercase">
                  LOBBY &amp; LOCKER ROOM
                </span>
                <p className="text-xs text-emerald-600 mt-1">Area Tunggu Pemain &bull; Musholla &bull; Toilet &amp; Shower</p>
              </div>

              {/* KANTIN & CAFE */}
              <div className="lg:col-span-3 p-6 flex flex-col items-center justify-center min-h-48.75 bg-emerald-950/90 text-center">
                <span className="text-xl font-extrabold tracking-[0.25em] text-emerald-700/80 uppercase">
                  KANTIN &amp; CAFE
                </span>
                <p className="text-xs text-emerald-600 mt-1">Minuman Dingin &amp; Snack</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* BOTTOM BAR */}
      <footer className="w-full max-w-360 mx-auto px-6 md:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 mr-2">
            <span className="w-6 h-2 rounded-full bg-emerald-600" />
            <span className="w-2 h-2 rounded-full bg-slate-300" />
          </div>

          <div className="bg-slate-100 p-1 rounded-xl border border-slate-200 inline-flex gap-1">
            <span className="px-4 py-1.5 rounded-lg bg-white text-slate-900 font-bold text-xs shadow-xs">
              DENAH LAPANGAN
            </span>
            <button
              type="button"
              onClick={() => openBookingModal('Lapangan 3')}
              className="px-4 py-1.5 rounded-lg text-slate-500 hover:text-slate-900 font-bold text-xs transition cursor-pointer"
            >
              BOOKING CEPAT
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-bold">
          <div className="flex items-center gap-2 text-slate-600">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Tersedia
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Sedang Dipakai
          </div>
        </div>
      </footer>

      {/* MODAL FORM BOOKING */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 md:p-7 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between mb-5">
              <div>
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Reservasi Online</span>
                <h2 className="text-xl font-extrabold text-slate-900">Booking Lapangan Futsal</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 font-bold cursor-pointer"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Pilih Lapangan</label>
                <select
                  value={selectedCourt}
                  onChange={(e) => setSelectedCourt(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-emerald-600"
                >
                  {courts.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name} ({c.type}) - {c.price}/jam
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Jam Main</label>
                  <input
                    type="time"
                    value={bookingForm.startTime}
                    onChange={(e) => setBookingForm({ ...bookingForm, startTime: e.target.value })}
                    required
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Durasi</label>
                  <select
                    value={bookingForm.duration}
                    onChange={(e) => setBookingForm({ ...bookingForm, duration: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-emerald-600"
                  >
                    <option value="1">1 Jam</option>
                    <option value="2">2 Jam</option>
                    <option value="3">3 Jam</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Nama Tim / Pemesan</label>
                <input
                  type="text"
                  placeholder="Contoh: Garuda FC"
                  value={bookingForm.teamName}
                  onChange={(e) => setBookingForm({ ...bookingForm, teamName: e.target.value })}
                  required
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">No. WhatsApp</label>
                <input
                  type="tel"
                  placeholder="0812xxxxxxxx"
                  value={bookingForm.whatsapp}
                  onChange={(e) => setBookingForm({ ...bookingForm, whatsapp: e.target.value })}
                  required
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-emerald-600/25 transition cursor-pointer"
              >
                Konfirmasi Booking
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}