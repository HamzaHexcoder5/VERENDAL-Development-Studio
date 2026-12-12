import usePageMeta from '../usePageMeta.js';
import Hero from '../components/Hero.jsx';
import Statement from '../components/Statement.jsx';
import Capabilities from '../components/Capabilities.jsx';
import Work from '../components/Work.jsx';
import Method from '../components/Method.jsx';
import TechStack from '../components/TechStack.jsx';
import Studio from '../components/Studio.jsx';
import Contact from '../components/Contact.jsx';

// The homepage: exactly the eight sections of the brief, in order —
// Hero, Statement, Capabilities, Work, Method, Again (technology layers),
// Studio (why Verendal), Contact. Navigation and footer come from <Layout>.
export default function Home() {
  usePageMeta(
    'Verendal',
    'Verendal designs, builds and improves software for businesses in the United States, United Kingdom, Europe, Australia and Canada. Web and mobile products, AI and automation, design, IT systems and cloud — a founder-led team based in Sialkot, working worldwide.'
  );

  return (
    <>
      <Hero />
      <Statement />
      <Capabilities />
      <Work />
      <Method />
      <TechStack />
      <Studio />
      <Contact />
    </>
  );
}
