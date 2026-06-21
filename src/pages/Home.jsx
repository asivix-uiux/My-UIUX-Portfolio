import { useLocation } from 'react-router-dom';
import HeroSection from '../sections/HeroSection';
import WorkList from '../sections/WorkList';
import GlobalReach from '../sections/GlobalReach';
import TechStack from '../sections/TechStack';
import GlobalCollaboration from '../sections/GlobalCollaboration';
import Workflow from '../sections/Workflow';
import UXJourney from '../sections/UXJourney';
import AboutSplit from '../sections/AboutSplit';
import Footer from '../sections/Footer';

export default function Home({ isPreloaderDone }) {
  const location = useLocation();
  const activeTab = location.hash.replace('#', '') || 'home';

  return (
    <div className="relative w-full z-10">
      {activeTab === 'home' && (
        <>
          <HeroSection isPreloaderDone={isPreloaderDone} />
          <WorkList />
          <GlobalReach />
          <TechStack />
          <GlobalCollaboration />
          <Workflow />
        </>
      )}

      {activeTab === 'experiences' && (
        <UXJourney />
      )}

      {/* These act as persistent sections/footer below the active tab content */}
      <AboutSplit />
      <Footer />
    </div>
  );
}
