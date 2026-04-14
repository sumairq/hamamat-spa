'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getServices } from '../lib/api';

// Fallback images per category
const CATEGORY_IMAGES = {
  facial: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&q=80',
  massage: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&q=80',
  body: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=400&q=80',
  package: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&q=80',
  other: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=400&q=80',
};

// Static fallback when API not connected
const FALLBACK_SERVICES = [
  { _id: '1', name: 'Facial', description: 'Rejuvenating facial treatments tailored to your skin type for a radiant glow.', price: 85, duration: 60, category: 'facial' },
  { _id: '2', name: 'Foot Spa', description: 'Relaxing foot treatment that soothes tired muscles and restores balance.', price: 55, duration: 45, category: 'body' },
  { _id: '3', name: 'Group Packages', description: 'Perfect for celebrations — enjoy a curated spa day with your group.', price: 220, duration: 120, category: 'package' },
  { _id: '4', name: 'Make Shea Butter', description: 'A unique hands-on workshop to craft your own artisanal shea butter.', price: 70, duration: 90, category: 'other' },
];

export default function Services() {
  const [services, setServices] = useState(FALLBACK_SERVICES);

  useEffect(() => {
    getServices()
      .then((res) => { if (res.data.length) setServices(res.data); })
      .catch(() => {});
  }, []);

  return (
    <section id="services" className="py-20 px-6 md:px-16 bg-cream">
      <h2 className="section-title mb-14">Our Top Services</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {services.map((service) => (
          <div key={service._id} className="flex flex-col items-start gap-4">
            {/* Circular image */}
            <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-cream-dark shadow-md self-center">
              <img
                src={service.image || CATEGORY_IMAGES[service.category] || CATEGORY_IMAGES.other}
                alt={service.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-display text-xl text-brown-800 font-semibold tracking-wide">
                {service.name}
              </h3>
              <p className="text-xs text-brown-500 leading-relaxed">{service.description}</p>
              <p className="text-sm font-semibold text-brown-700">
                ${service.price} · {service.duration} min
              </p>
            </div>

            <Link
              href={`/book?serviceId=${service._id}`}
              className="btn-primary text-[10px]"
            >
              Book Now
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
