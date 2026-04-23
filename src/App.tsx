import Hero from './components/Hero';
import Story from './components/Story';
import Schedule from './components/Schedule';
import Venue from './components/Venue';
import RSVP from './components/RSVP';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-white text-slate-900 selection:bg-gold/30 selection:text-slate-900">
      <main>
        <Hero />
        <Story />
        <Schedule />
        <Venue />
        <RSVP />
      </main>
      <Footer />
    </div>
  );
}

export default App;
