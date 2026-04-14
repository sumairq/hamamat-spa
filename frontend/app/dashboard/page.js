'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getMyBookings, cancelBooking } from '../../lib/api';
import { getUser, clearAuth, isAuthenticated } from '../../lib/auth';

const STATUS_STYLES = {
  pending: 'bg-yellow-50 text-yellow-700 border border-yellow-200',
  confirmed: 'bg-green-50 text-green-700 border border-green-200',
  cancelled: 'bg-red-50 text-red-400 border border-red-200',
};

export default function DashboardPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(null);
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated()) { router.push('/login'); return; }
    setUser(getUser());
    fetchBookings();
  }, []);

  const fetchBookings = () => {
    setLoading(true);
    getMyBookings()
      .then((res) => setBookings(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  const handleCancel = async (id) => {
    if (!confirm('Cancel this booking?')) return;
    setCancelling(id);
    try {
      await cancelBooking(id);
      setBookings((prev) => prev.map((b) => b._id === id ? { ...b, status: 'cancelled' } : b));
    } catch {
      alert('Could not cancel booking. Please try again.');
    } finally {
      setCancelling(null);
    }
  };

  const handleLogout = () => {
    clearAuth();
    router.push('/');
  };

  const upcoming = bookings.filter((b) => b.status !== 'cancelled' && new Date(b.date) >= new Date());
  const past = bookings.filter((b) => b.status === 'cancelled' || new Date(b.date) < new Date());

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="bg-brown-800 text-cream px-8 py-5 flex items-center justify-between">
        <Link href="/" className="font-display text-2xl tracking-widest uppercase">Hamamat</Link>
        <div className="flex items-center gap-6">
          <Link href="/book" className="text-xs tracking-widest uppercase text-cream/70 hover:text-cream transition-colors">
            Book New
          </Link>
          <button
            onClick={handleLogout}
            className="text-xs tracking-widest uppercase text-cream/70 hover:text-cream transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-14">
        {/* Welcome */}
        <div className="mb-12">
          <p className="text-xs tracking-widest uppercase text-brown-400 mb-1">Your Account</p>
          <h1 className="font-display text-4xl text-brown-800">
            Welcome, {user?.name?.split(' ')[0]}
          </h1>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 mb-14">
          {[
            { label: 'Total Bookings', value: bookings.length },
            { label: 'Upcoming', value: upcoming.length },
            { label: 'Completed / Cancelled', value: past.length },
          ].map(({ label, value }) => (
            <div key={label} className="bg-white p-6 border border-brown-100">
              <p className="text-3xl font-display text-brown-700">{value}</p>
              <p className="text-xs text-brown-400 tracking-wide mt-1 uppercase">{label}</p>
            </div>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20 text-brown-400 text-sm tracking-wide">Loading your bookings...</div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-20 flex flex-col items-center gap-5">
            <p className="text-brown-400 text-sm">You haven&apos;t made any bookings yet.</p>
            <Link href="/book" className="btn-primary">Book a Service</Link>
          </div>
        ) : (
          <>
            {upcoming.length > 0 && (
              <div className="mb-12">
                <h2 className="font-display text-2xl text-brown-800 mb-6 tracking-wide">Upcoming</h2>
                <div className="flex flex-col gap-4">
                  {upcoming.map((booking) => (
                    <BookingCard
                      key={booking._id}
                      booking={booking}
                      onCancel={handleCancel}
                      cancelling={cancelling}
                    />
                  ))}
                </div>
              </div>
            )}

            {past.length > 0 && (
              <div>
                <h2 className="font-display text-2xl text-brown-700 mb-6 tracking-wide opacity-60">Past & Cancelled</h2>
                <div className="flex flex-col gap-4 opacity-60">
                  {past.map((booking) => (
                    <BookingCard key={booking._id} booking={booking} past />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

function BookingCard({ booking, onCancel, cancelling, past }) {
  const formattedDate = new Date(booking.date).toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <div className="bg-white p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border border-brown-100">
      <div className="flex flex-col gap-1">
        <h3 className="font-display text-xl text-brown-800">
          {booking.service?.name || 'Service'}
        </h3>
        <p className="text-sm text-brown-500">
          {formattedDate} at {booking.timeSlot}
        </p>
        {booking.notes && (
          <p className="text-xs text-brown-400 italic mt-1">&ldquo;{booking.notes}&rdquo;</p>
        )}
      </div>

      <div className="flex items-center gap-4">
        <span className="font-semibold text-brown-700 text-sm">${booking.totalPrice}</span>
        <span className={`text-[10px] px-3 py-1 uppercase tracking-widest font-semibold ${STATUS_STYLES[booking.status]}`}>
          {booking.status}
        </span>
        {!past && booking.status !== 'cancelled' && (
          <button
            onClick={() => onCancel(booking._id)}
            disabled={cancelling === booking._id}
            className="text-xs text-red-400 hover:text-red-600 transition-colors tracking-wide disabled:opacity-50"
          >
            {cancelling === booking._id ? 'Cancelling...' : 'Cancel'}
          </button>
        )}
      </div>
    </div>
  );
}
