'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { register } from '../../lib/api';
import { saveAuth } from '../../lib/auth';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await register({ name: form.name, email: form.email, phone: form.phone, password: form.password });
      saveAuth(res.data.token, res.data.user);
      router.push('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Left image panel */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=900&q=80"
          alt="Spa treatment"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brown-900/40" />
        <div className="absolute bottom-12 left-12">
          <span className="text-cream font-display text-3xl font-light tracking-widest uppercase">Hamamat</span>
          <p className="text-cream/70 text-xs tracking-[0.3em] uppercase mt-1">Sheabutter Spa Institute</p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-8 py-12">
        <div className="w-full max-w-md">
          <div className="mb-10">
            <Link href="/" className="text-brown-400 text-xs tracking-widest uppercase hover:text-brown-600 transition-colors">
              ← Back to Home
            </Link>
          </div>

          <h1 className="font-display text-4xl text-brown-800 tracking-wide mb-2">Create Account</h1>
          <p className="text-sm text-brown-400 mb-10">Join us and start booking your spa experiences.</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="block text-xs font-semibold text-brown-600 tracking-widest uppercase mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Jane Doe"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-brown-600 tracking-widest uppercase mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-brown-600 tracking-widest uppercase mb-2">Phone (optional)</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+1 234 567 8900"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-brown-600 tracking-widest uppercase mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
                placeholder="Min. 6 characters"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-brown-600 tracking-widest uppercase mb-2">Confirm Password</label>
              <input
                type="password"
                name="confirm"
                value={form.confirm}
                onChange={handleChange}
                required
                placeholder="Repeat password"
                className="input-field"
              />
            </div>

            {error && <p className="text-red-500 text-xs">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full mt-2 disabled:opacity-50"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="mt-8 text-sm text-brown-400 text-center">
            Already have an account?{' '}
            <Link href="/login" className="text-brown-700 font-medium hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
