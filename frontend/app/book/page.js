'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { getServices, getService } from '../../lib/api';
import BookingModal from '../../components/BookingModal';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const CATEGORY_IMAGES = {
  facial: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80',
  massage: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
  body: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&q=80',
  package: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80',
  other: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=600&q=80',
};

function BookPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const serviceIdParam = searchParams.get('serviceId');
  const dateParam = searchParams.get('date');

  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    getServices().then((res) => {
      setServices(res.data);
      if (serviceIdParam) {
        const found = res.data.find((s) => s._id === serviceIdParam);
        if (found) {
          setSelectedService(found);
          setShowModal(true);
        }
      }
    }).catch(() => {});
  }, [serviceIdParam]);

  return (
    <div className="min-h-screen bg-cream">
      <div className="relative bg-brown-800 pt-24 pb-16 px-8 text-center">
        <Navbar />
        <h1 className="font-display text-5xl text-cream font-light tracking-widest uppercase">
          Book a Service
        </h1>
        <p className="text-cream/60 text-sm mt-3 tracking-wide">Choose a service to begin your journey</p>
      </div>

      <section className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service) => (
          <div
            key={service._id}
            className="bg-white shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
            onClick={() => { setSelectedService(service); setShowModal(true); }}
          >
            <div className="overflow-hidden h-48">
              <img
                src={service.image || CATEGORY_IMAGES[service.category] || CATEGORY_IMAGES.other}
                alt={service.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5 flex flex-col gap-3">
              <h3 className="font-display text-xl text-brown-800">{service.name}</h3>
              <p className="text-xs text-brown-400 leading-relaxed line-clamp-2">{service.description}</p>
              <div className="flex items-center justify-between mt-1">
                <span className="text-brown-700 font-semibold text-sm">${service.price}</span>
                <span className="text-brown-400 text-xs">{service.duration} min</span>
              </div>
              <button className="btn-primary text-[10px] mt-1">Book Now</button>
            </div>
          </div>
        ))}
      </section>

      {showModal && selectedService && (
        <BookingModal
          service={selectedService}
          date={dateParam || ''}
          onClose={() => { setShowModal(false); router.push('/book'); }}
        />
      )}

      <Footer />
    </div>
  );
}

export default function BookPageWrapper() {
  return (
    <Suspense>
      <BookPage />
    </Suspense>
  );
}
