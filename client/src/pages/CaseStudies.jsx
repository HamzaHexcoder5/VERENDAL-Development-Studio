import usePageMeta from '../usePageMeta.js';
import PageCta from '../components/PageCta.jsx';
import Concepts from '../components/Concepts.jsx';
import HelixRibbonHero from '../components/ui/helix-ribbon-hero.jsx';
import { useSiteContent } from '../site-content.jsx';

// Short captions for the hero's closing grid: the full concept names would
// wrap the fixed 12px caption row on the two-column phone grid.
const TILE_TITLES = [
  'Shared mobility',
  'Loyalty rewards',
  'Ordering portal',
  'Museum ticketing',
  'Audio storefront',
];

// Six more projects only ride the ribbon — the component never captions past
// six — so the helix keeps its full turn. They come from the journal and the
// studio gallery: the team's own photographs, never the service visuals used
// elsewhere on the page. Ribbon slices stretch to a 3:2 tile, so every source
// is re-cropped to that ratio to keep portrait shots from distorting.
const landscape = (src) => src
  .replace(/([?&])w=\d+/, '$1w=768')
  .replace(/([?&])h=\d+/, '$1h=512')
  .replace(/([?&])q=\d+/, '$1q=72');

const ribbonFillers = (content) => [
  ...(content.journalShots || []).slice(0, 4),
  ...(content.studioShots || []).slice(0, 2),
].map((shot) => {
  const image = shot.img || shot;
  return { src: landscape(image.src), title: image.alt };
});

// Case studies: the scroll-pinned helix ribbon hero opens the page — the name
// splits, a ribbon of project imagery spins through, and the first six tiles
// land in a captioned grid — then the labelled capability concepts as journal
// stories and the page's closing CTA. No autoplay: the ribbon moves only with
// the reader's scroll. Every entry stays a labelled concept until the owner
// approves real client work.
export default function CaseStudies() {
  usePageMeta(
    'Case studies — Verendal',
    'Selected builds from Verendal: capability concepts across mobility, loyalty, ordering, ticketing and commerce, each labelled accurately.'
  );

  const { content } = useSiteContent();
  const work = content.work || [];

  // Five labelled concepts, one honest "coming soon" slot so the closing
  // grid lands as a full 3 × 2, then six journal/studio fillers: twelve ride
  // the helix, the first six fill the grid.
  const projects = [
    ...work.slice(0, 5).map((item, i) => ({ src: item.img.src, title: TILE_TITLES[i] || item.name })),
    { src: '/assets/verendal-system-visual.webp', title: 'Coming soon' },
    ...ribbonFillers(content),
  ];

  return (
    <>
      <HelixRibbonHero
        className="cs-hero"
        background="#000d1d"
        foreground="#ffffff"
        greeting="Our selected"
        name="Work."
        portrait="/assets/verendal-v-color-dark.svg"
        portraitAlt="Verendal"
        projects={projects}
        brand="Verendal"
        links={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Industries', href: '/industries' },
          { label: 'About', href: '/about' },
        ]}
        cta={{ label: 'Start a conversation', href: '/contact' }}
        count="( 05 projects )"
        bio="Five capability concepts we designed and built at Verendal, each labelled accurately until approved client work joins them."
        scrollHint="Scroll down"
      />
      <Concepts />
      <PageCta
        className="pg-cta--cs"
        title="Want to see work like yours?"
        text="Describe your product or system and we will show you the most relevant examples — including work under NDA."
      >
        {/* the closing visual: three of the concept prints fanned like
            dropped photos, with a glass chip naming the set. Decorative —
            the same images the journal already loaded. */}
        <div className="pg-cta__stack" data-8b-motion="arrive" data-8b-items=":scope > *" aria-hidden="true">
          <img className="pg-cta__shot pg-cta__shot--a" src={work[0]?.img.src} alt="" loading="lazy" />
          <img className="pg-cta__shot pg-cta__shot--b" src={work[2]?.img.src} alt="" loading="lazy" />
          <img className="pg-cta__shot pg-cta__shot--c" src={work[4]?.img.src} alt="" loading="lazy" />
          <span className="pg-cta__chip">05 concepts</span>
        </div>
      </PageCta>
    </>
  );
}
