import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import AboutUs from '../components/AboutUs';
import HoursLocation from '../components/HoursLocation';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <main>
      <div className="relative">
        <Navbar />
        <Hero />
      </div>
      <Services />
      <AboutUs />
      <HoursLocation />
      <Footer />
    </main>
  );
}
