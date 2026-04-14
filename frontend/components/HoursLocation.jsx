const HOURS = [
  { day: 'Sunday', time: '10:00 AM — 7:00 PM' },
  { day: 'Monday', time: '10:00 AM — 7:00 PM' },
  { day: 'Tuesday', time: '10:00 AM — 7:00 PM' },
  { day: 'Wednesday', time: '10:00 AM — 7:00 PM' },
  { day: 'Thursday', time: '10:00 AM — 7:00 PM' },
  { day: 'Friday', time: '12:00 PM — 7:00 PM' },
  { day: 'Saturday', time: '10:00 AM — 7:00 PM' },
];

export default function HoursLocation() {
  return (
    <section className="py-20 px-6 md:px-16 bg-cream">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
        {/* Hours */}
        <div>
          <h2 className="section-title mb-10">Hours</h2>
          <ul className="flex flex-col gap-3">
            {HOURS.map(({ day, time }) => (
              <li key={day} className="flex items-center gap-3 text-sm text-brown-600">
                <span className="text-brown-400 text-xs">◎</span>
                <span className="w-28 text-brown-700 font-medium">{day}</span>
                <span>{time}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Location */}
        <div>
          <h2 className="section-title mb-10">Location</h2>
          <div className="flex flex-col gap-3 mb-6">
            <p className="flex items-center gap-3 text-sm text-brown-600">
              <span className="text-brown-400">📍</span>
              123 Wellness Street, Spa City
            </p>
            <p className="flex items-center gap-3 text-sm text-brown-600">
              <span className="text-brown-400">📞</span>
              +91 98766 43210
            </p>
          </div>

          {/* Map embed placeholder */}
          <div className="w-full h-52 bg-brown-100 overflow-hidden rounded-sm">
            <iframe
              title="Hamamat Location"
              width="100%"
              height="100%"
              loading="lazy"
              style={{ border: 0 }}
              src="https://www.google.com/maps/embed/v1/place?key=AIzaSyD-9tSrke72PouQMnMX-a7eZSW0jkFMBWY&q=spa+wellness+center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
