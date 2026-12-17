import { lazy, Suspense } from 'react';
import { ParasolProvider } from './ui/demo/ParasolProvider';
import { SmoothScroll } from './ui/motion/SmoothScroll';
import { BeachMap } from './ui/sections/BeachMap';
import { Closing, Faq } from './ui/sections/Closing';
import { Demo } from './ui/sections/Demo';
import { Hero } from './ui/sections/Hero';
import { Languages } from './ui/sections/Languages';
import { OpenSpace } from './ui/sections/OpenSpace';
import { Payments } from './ui/sections/Payments';
import { Seasons } from './ui/sections/Seasons';
import { SiteHeader } from './ui/sections/SiteHeader';

// three.js is the heaviest chunk; the page is fully usable before the sea arrives.
const SeaCanvas = lazy(() =>
  import('./ui/webgl/SeaCanvas').then((m) => ({ default: m.SeaCanvas })),
);

/**
 * The page reads as one day on the beach: late morning at the top,
 * sunset at the bottom. Sea sections are transparent over the WebGL sea;
 * sand sections sit on the shore.
 */
export function App() {
  return (
    <ParasolProvider>
      <SmoothScroll>
        <a className="skip-link" href="#demo">
          Skip to the live demo
        </a>
        <Suspense fallback={null}>
          <SeaCanvas />
        </Suspense>
        <SiteHeader />
        <main>
          <Hero />
          <BeachMap />
          <Languages />
          <Payments />
          <OpenSpace />
          <Seasons />
          <Demo />
          <Faq />
          <Closing />
        </main>
      </SmoothScroll>
    </ParasolProvider>
  );
}
