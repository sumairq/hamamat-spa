'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getServices } from '../lib/api';

export default function Hero() {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState('');
  const [date, setDate] = useState('');
  const router = useRouter();

  useEffect(() => {
    getServices()
      .then((res) => {
        setServices(res.data);
        if (res.data.length) setSelectedService(res.data[0]._id);
      })
      .catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!selectedService || !date) return;
    router.push(`/book?serviceId=${selectedService}&date=${date}`);
  };

  // Default to today's date string for min
  const today = new Date().toISOString().split('T')[0];

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=1600&q=80')",
        }}
      />
      {/* Warm overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-brown-900/60 via-brown-800/50 to-brown-900/70" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-10 px-4 text-center">
        <h1 className="font-display text-5xl md:text-7xl text-cream font-light tracking-[0.15em] uppercase">
          Book the Experience
        </h1>

        {/* Search bar */}
        <form
          onSubmit={handleSearch}
          className="flex flex-col sm:flex-row items-stretch gap-0 bg-white/95 shadow-2xl w-full max-w-2xl"
        >
          {/* Service selector */}
          <div className="relative flex-1 border-b sm:border-b-0 sm:border-r border-brown-200">
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full h-full px-5 py-4 text-sm text-brown-700 bg-transparent appearance-none focus:outline-none cursor-pointer uppercase tracking-wider"
            >
              {services.length === 0 && (
                <option value="">Loading services...</option>
              )}
              {services.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-brown-400">
              ▾
            </span>
          </div>

          {/* Date picker */}
          <div className="relative flex-1 border-b sm:border-b-0 sm:border-r border-brown-200">
            <input
              type="date"
              value={date}
              min={today}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-5 py-4 text-sm text-brown-700 bg-transparent appearance-none focus:outline-none cursor-pointer uppercase tracking-wider"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="bg-brown-700 text-cream px-8 py-4 text-xs font-semibold tracking-widest uppercase hover:bg-brown-800 transition-colors whitespace-nowrap"
          >
            Search
          </button>
        </form>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream/60">
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
