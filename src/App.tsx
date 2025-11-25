import { useEffect } from 'react';
import Problem from './components/Problem';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Impact from './components/Impact';
import CTA from './components/CTA';
import ThankYou from './components/ThankYou';
import ScrollProgress from './components/ScrollProgress';

function App() {
  useEffect(() => {
    document.title = 'Roadmap.AI - Accélérez vos compétences';
  }, []);

  return (
    <div className="relative">
      <ScrollProgress />
      <Problem />
      <Hero />
      <Features />
      <HowItWorks />
      <Impact />
      <CTA />
      <ThankYou />
    </div>
  );
}

export default App;
