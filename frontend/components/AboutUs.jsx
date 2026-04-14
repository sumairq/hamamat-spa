export default function AboutUs() {
  return (
    <section className="py-20 bg-cream-dark">
      <div className="max-w-6xl mx-auto px-6 md:px-16 grid md:grid-cols-2 gap-0 items-center">
        {/* Text side */}
        <div className="bg-peach p-12 md:p-16 flex flex-col gap-6">
          <h2 className="section-title">About Us</h2>
          <p className="text-sm text-brown-600 leading-loose">
            Our philosophy is rooted in the ancient tradition of healing touch.
            Each massage is thoughtfully designed to address your unique needs —
            whether you seek relief from chronic tension, recovery from injury,
            or simply a moment of profound rest.
          </p>
          <p className="text-sm text-brown-600 leading-loose">
            Our therapists combine time-honoured techniques with modern
            understanding of the body&apos;s systems, creating treatments that
            work in harmony with your natural rhythms. Every session is a
            personalized journey toward greater well-being.
          </p>
        </div>

        {/* Image side */}
        <div className="relative h-80 md:h-full min-h-[400px]">
          <img
            src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=800&q=80"
            alt="Hamamat spa interior"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Logo watermark */}
          <div className="absolute top-6 right-6 flex flex-col items-end">
            <span className="text-cream font-display text-xl font-semibold tracking-widest uppercase drop-shadow">
              Hamamat
            </span>
            <span className="text-cream/80 text-[8px] tracking-[0.3em] uppercase drop-shadow">
              Sheabutter Spa Institute
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
