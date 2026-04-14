'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getUser, clearAuth } from '../lib/auth';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setUser(getUser());
  }, []);

  const handleLogout = () => {
    clearAuth();
    setUser(null);
    router.push('/');
  };

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5">
      {/* Logo */}
      <Link href="/" className="flex flex-col items-start leading-none">
        <span className="text-cream font-display text-2xl font-semibold tracking-widest uppercase">
          Hamamat
        </span>
        <span className="text-cream/70 text-[9px] tracking-[0.3em] uppercase">
          Sheabutter Spa Institute
        </span>
      </Link>

      {/* Desktop nav */}
      <div className="hidden md:flex items-center gap-8">
        <Link
          href="/"
          className="text-cream text-xs tracking-widest uppercase hover:text-cream/70 transition-colors"
        >
          Home
        </Link>
        <Link
          href="/#services"
          className="text-cream text-xs tracking-widest uppercase hover:text-cream/70 transition-colors"
        >
          Services
        </Link>
        {user ? (
          <>
            <Link
              href="/dashboard"
              className="text-cream text-xs tracking-widest uppercase hover:text-cream/70 transition-colors"
            >
              My Bookings
            </Link>
            <button
              onClick={handleLogout}
              className="text-cream text-xs tracking-widest uppercase hover:text-cream/70 transition-colors"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            href="/login"
            className="text-cream text-xs tracking-widest uppercase hover:text-cream/70 transition-colors"
          >
            Login
          </Link>
        )}
      </div>

      {/* Mobile hamburger */}
      <button
        className="md:hidden text-cream"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {menuOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-brown-800 flex flex-col items-center gap-5 py-6 md:hidden">
          <Link href="/" onClick={() => setMenuOpen(false)} className="text-cream text-xs tracking-widest uppercase">Home</Link>
          <Link href="/#services" onClick={() => setMenuOpen(false)} className="text-cream text-xs tracking-widest uppercase">Services</Link>
          {user ? (
            <>
              <Link href="/dashboard" onClick={() => setMenuOpen(false)} className="text-cream text-xs tracking-widest uppercase">My Bookings</Link>
              <button onClick={handleLogout} className="text-cream text-xs tracking-widest uppercase">Logout</button>
            </>
          ) : (
            <Link href="/login" onClick={() => setMenuOpen(false)} className="text-cream text-xs tracking-widest uppercase">Login</Link>
          )}
        </div>
      )}
    </nav>
  );
}
