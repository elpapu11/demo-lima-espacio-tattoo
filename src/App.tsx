import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { ArtistRoster } from './sections/ArtistRoster';
import { Gallery } from './sections/Gallery';
import { StyleExplorer } from './sections/StyleExplorer';
import { BookingProcess } from './sections/BookingProcess';
import { Tourists } from './sections/Tourists';
import { CTAFinal } from './sections/CTAFinal';

function App() {
  return (
    <div className="min-h-[100dvh]">
      <Navigation />
      <Hero />
      <ArtistRoster />
      <Gallery />
      <StyleExplorer />
      <BookingProcess />
      <Tourists />
      <CTAFinal />
      <Footer />
    </div>
  );
}

export default App;
