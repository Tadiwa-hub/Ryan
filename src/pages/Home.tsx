import { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import RoomsSection from '../components/RoomsSection';
import BookingForm from '../components/BookingForm';
import Gallery from '../components/Gallery';
import Footer from '../components/Footer';

const Home = () => {
  const [selectedRoomId, setSelectedRoomId] = useState<string | undefined>(undefined);

  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <RoomsSection onSelectRoom={setSelectedRoomId} />
      <BookingForm selectedRoomId={selectedRoomId} />
      <Gallery />
      <Footer />
    </main>
  );
};

export default Home;
