'use client';

import { useState, useEffect } from 'react';
import { getAvailableSlots, createBooking } from '../lib/api';
import { isAuthenticated } from '../lib/auth';
import { useRouter } from 'next/navigation';

export default function BookingModal({ service, date: initialDate, onClose }) {
  const [date, setDate] = useState(initialDate || '');
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (!service?._id || !date) return;
    getAvailableSlots(service._id, date)
      .then((res) => {
        setSlots(res.data.available);
        setSelectedSlot('');
      })
      .catch(() => setSlots([]));
  }, [service, date]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated()) {
      router.push(`/login?redirect=/book?serviceId=${service._id}&date=${date}`);
      return;
    }
    if (!selectedSlot) { setError('Please select a time slot.'); return; }

    setLoading(true);
    setError('');
    try {
      await createBooking({ serviceId: service._id, date, timeSlot: selectedSlot, notes });
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
        <div className="bg-white max-w-md w-full p-10 flex flex-col items-center gap-6 text-center">
          <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
            <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="font-display text-2xl text-brown-800">Booking Confirmed!</h3>
          <p className="text-sm text-brown-500">
            Your <strong>{service.name}</strong> appointment is booked for{' '}
            <strong>{new Date(date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</strong>{' '}
            at <strong>{selectedSlot}</strong>.
          </p>
          <div className="flex gap-4">
            <button onClick={() => router.push('/dashboard')} className="btn-primary">
              View My Bookings
            </button>
            <button onClick={onClose} className="btn-outline">
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="bg-white max-w-lg w-full p-8 md:p-10 relative">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-brown-400 hover:text-brown-700 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h3 className="font-display text-2xl text-brown-800 mb-1">Book {service.name}</h3>
        <p className="text-xs text-brown-400 tracking-wide mb-8">
          ${service.price} · {service.duration} minutes
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Date */}
          <div>
            <label className="block text-xs font-semibold text-brown-600 tracking-widest uppercase mb-2">
              Select Date
            </label>
            <input
              type="date"
              value={date}
              min={today}
              onChange={(e) => setDate(e.target.value)}
              required
              className="input-field"
            />
          </div>

          {/* Time slot */}
          {date && (
            <div>
              <label className="block text-xs font-semibold text-brown-600 tracking-widest uppercase mb-2">
                Available Time Slots
              </label>
              {slots.length === 0 ? (
                <p className="text-sm text-brown-400 italic">No slots available for this date.</p>
              ) : (
                <div className="grid grid-cols-3 gap-2">
                  {slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2 text-xs border transition-colors ${
                        selectedSlot === slot
                          ? 'bg-brown-700 text-cream border-brown-700'
                          : 'border-brown-200 text-brown-600 hover:border-brown-500'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Notes */}
          <div>
            <label className="block text-xs font-semibold text-brown-600 tracking-widest uppercase mb-2">
              Notes (optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="Any special requests or health considerations..."
              className="input-field resize-none"
            />
          </div>

          {error && <p className="text-red-500 text-xs">{error}</p>}

          <button
            type="submit"
            disabled={loading || !selectedSlot}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Booking...' : !isAuthenticated() ? 'Login to Book' : 'Confirm Booking'}
          </button>
        </form>
      </div>
    </div>
  );
}
