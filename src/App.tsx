
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { InfoSections } from './components/InfoSections';
import { CommunityInfo } from './components/CommunityInfo';
import { Footer } from './components/Footer';
import './styles/globals.css';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-black">
      <Navigation />
      <Hero />
      <InfoSections />
      <CommunityInfo />
      <Footer />
    </div>
  );
}
