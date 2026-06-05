import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import RoomsSection from '../components/RoomsSection';
import BookingForm from '../components/BookingForm';
import Gallery from '../components/Gallery';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <RoomsSection />
      <BookingForm />
      <Gallery />
      <Footer />
    </main>
  );
};

export default Home;
