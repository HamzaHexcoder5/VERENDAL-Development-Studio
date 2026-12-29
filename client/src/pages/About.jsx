import ExternalLink from '../components/ExternalLink.jsx';
/* about: the company page, rebuilt from scratch — a dark opening that states
   who Verendal is with a short copy column beside the world map, then three
   numbered bands: the purpose beside a photo collage, the founder-led
   structure with a team photograph, the six client promises as cards — and a
   team rail of flippable lanyard badges. All copy comes from
   content.site.about and content.expectations; only the layout is new.
   Responsive by construction: every band is a single column on phones, the
   collage's inset photo drops away below 700px, and nothing carries a fixed
   width. */

import { Link } from 'react-router-dom';
import usePageMeta from '../usePageMeta.js';
import { useSiteContent } from '../site-content.jsx';
import PageCta from '../components/PageCta.jsx';
import WorldMap from '../components/ui/world-map.jsx';
import TeamLanyardRail from '../components/ui/team-lanyard-rail.jsx';

// The photographs live in the content at home-collage resolution; the same
// crops load larger here, exactly like the case-studies ribbon re-crops.
const hires = (src, w, h) => src
  .replace(/([?&])w=\d+/, '$1w=' + w)
  .replace(/([?&])h=\d+/, '$1h=' + h);

const FACTS = ['Founder-led', 'Sialkot, Pakistan', 'Working worldwide'];

const MARKETS = [
  'United States', 'United Kingdom', 'Europe', 'Australia', 'Canada',
  'United Arab Emirates', 'Saudi Arabia', 'Singapore', 'South Africa', 'Brazil',
];

// The hub and the ten market dots on the 800 x 400 dotted world map: real
// lat/lng snapped by the dotted-map package onto land, then re-snapped by the
// generator to the exact dot the path emits (Sydney was 4px off its dot
// otherwise). Each market sits at the geographic CENTRE of its country — not
// on a coastal city — so the marker lands in the middle of the landmass
// instead of on a corner of it, and the spokes run from Sialkot out to each
// market. The hub stays on Sialkot itself. No captions: the map reads as pure
// geography and the copy column carries the words. Values are in the map's
// own 800 x 400 space.
const MAP_HUB = { x: 575.8, y: 159.3 };
const MAP_MARKETS = [
  { x: 145.5, y: 79.7 }, // Canada (centre)
  { x: 163.6, y: 138.6 }, // United States (centre, Kansas)
  { x: 393.9, y: 90.1 }, // United Kingdom (centre)
  { x: 430.3, y: 103.9 }, // Europe (centre of the mainland)
  { x: 719.2, y: 301.4 }, // Australia (centre)
  { x: 529.3, y: 183.6 }, // United Arab Emirates (centre)
  { x: 509.1, y: 183.6 }, // Saudi Arabia (centre)
  { x: 644.4, y: 235.6 }, // Singapore (the island itself)
  { x: 456.6, y: 315.2 }, // South Africa (centre)
  { x: 274.7, y: 273.7 }, // Brazil (centre)
];

const ARROW = (
  <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
  </svg>
);

// The six people behind the studio, rendered as lanyard badges you can flip.
// Images live in public/team — the two real portraits supplied by the team
// plus portraits sourced for the rest of the bench. Bios stay short (three
// badge lines) and each card carries a single Email link so the flipped face
// never runs out of room.
const TEAM = [
  {
    id: 'ali-hassan',
    name: 'Ali Hassan',
    role: 'Founder & CEO',
    team: 'Leadership',
    tone: 1,
    image: '/team/ali-hassan.png',
    bio: 'Scopes every engagement and signs off the final build. Still writes code most weeks.',
    tags: ['Delivery', 'Strategy'],
    links: [{ label: 'Email', href: 'mailto:hello@verendal.com' }],
  },
  {
    id: 'hamza-nadeem',
    name: 'Hamza Nadeem',
    role: 'Design Lead',
    team: 'Product',
    tone: 3,
    image: '/team/hamza-nadeem.png',
    bio: 'Turns briefs into interfaces: design systems, motion and the front end that carries them.',
    tags: ['Design', 'React'],
    links: [{ label: 'Email', href: 'mailto:hello@verendal.com' }],
  },
  {
    id: 'usman-tariq',
    name: 'Usman Tariq',
    role: 'Backend Engineer',
    team: 'Platform',
    tone: 2,
    image: '/team/usman-tariq.png',
    bio: 'Owns the APIs, data models and deployments, with backups and monitoring from day one.',
    tags: ['Node.js', 'AWS'],
    links: [{ label: 'Email', href: 'mailto:hello@verendal.com' }],
  },
  {
    id: 'bilal-ahmed',
    name: 'Bilal Ahmed',
    role: 'QA Engineer',
    team: 'Quality',
    tone: 4,
    image: '/team/bilal-ahmed.png',
    bio: 'Writes the test plans and automation that keep every release quiet and predictable.',
    tags: ['QA', 'Automation'],
    links: [{ label: 'Email', href: 'mailto:hello@verendal.com' }],
  },
  {
    id: 'hassan-raza',
    name: 'Hassan Raza',
    role: 'Frontend Engineer',
    team: 'Engineering',
    tone: 5,
    image: '/team/hassan-raza.png',
    bio: 'Builds the interfaces people actually use — fast, accessible and consistent.',
    tags: ['React', 'A11y'],
    links: [{ label: 'Email', href: 'mailto:hello@verendal.com' }],
  },
  {
    id: 'umar-farooq',
    name: 'Umar Farooq',
    role: 'DevOps Engineer',
    team: 'Infrastructure',
    tone: 6,
    image: '/team/umar-farooq.png',
    bio: 'Keeps every release shipping: pipelines, infrastructure and monitoring.',
    tags: ['CI/CD', 'Docker'],
    links: [{ label: 'Email', href: 'mailto:hello@verendal.com' }],
  },
];

export default function About() {
  const { content } = useSiteContent();
  const data = content.site.about;
  const [why, org, expect] = data.blocks;
  const [shotDesk, shotLaugh, , shotTeam] = content.studioShots;

  usePageMeta(
    'About Verendal — Verendal',
    'Verendal is a founder-led software and digital solutions company in Sialkot, Pakistan, working with businesses in the United States, United Kingdom, Europe, Australia and Canada.'
  );

  // The lead's second clause (the market list) is told by the map instead, so
  // the copy column keeps the first sentence — plus one short sentence of its
  // own, so the column has a little more to read without becoming a paragraph
  // and without repeating what the map already says.
  const leadShort = `${data.lead.replace(/,\s*working with\s[\s\S]*$/, '.')} We design, build and ship web, mobile and cloud products for growing teams.`;

  return (
    <>
      {/* the dark opening: a short copy column on the left — breadcrumb,
          headline, one-sentence lead, the three facts and the closing pair
          of actions — with the world map on the right */}
      <header className="pg-head ab-head">
        <div className="ab-head__row">
          <div className="ab-head__copy">
            {/* every block in the column is revealed the same way — one rise,
                one trigger (88%), no per-item stagger and no word-by-word ink —
                so breadcrumb, headline, lead, facts and actions arrive as one
                lockup instead of five different effects */}
            <nav className="pg-crumb m-text-6" aria-label="Breadcrumb" data-8b-motion="rise" data-8b-enter="88%">
              <Link to="/">Home</Link>
              <span className="pg-crumb__step">
                <span aria-hidden="true">/</span>
                <span aria-current="page">About</span>
              </span>
            </nav>
            <h1 className="m-text-3 pg-title ab-head__title" data-8b-motion="rise" data-8b-enter="88%">
              {data.title}<span className="m-dot" aria-hidden="true"></span>
            </h1>
            <p className="m-text-5 pg-lead ab-head__lead" data-8b-motion="rise" data-8b-enter="88%">{leadShort}</p>
            <div data-8b-motion="rise" data-8b-enter="88%">
              <ul className="ab-facts">
                {FACTS.map((fact) => <li className="m-badge" key={fact}>{fact}</li>)}
              </ul>
            </div>
            {/* the column closes on a real call to action: the site's primary
                button beside a text link into the work */}
            <div className="ab-head__actions" data-8b-motion="rise" data-8b-enter="88%">
              <Link className="m-btn" to="/contact"><span className="m-btn__label">Start a conversation</span></Link>
              <Link className="m-link" to="/case-studies"><span className="m-link__label">See our work</span>{ARROW}</Link>
            </div>
          </div>

          <div className="ab-head__visual">
            <div className="ab-map" data-8b-motion="iris" data-8b-enter="88%">
              <WorldMap
                hub={MAP_HUB}
                markets={MAP_MARKETS}
                label={`A world map marking Verendal's markets: ${MARKETS.join(', ')}.`}
              />
            </div>
          </div>
        </div>
      </header>

      {/* 01 — the purpose, beside a two-photo collage */}
      <section className="ab-story" id="why" aria-labelledby="why-title">
        <div className="ab-story__text">
          <p className="m-text-6 ab-label">01 · Purpose</p>
          <h2 className="m-text-4" id="why-title" data-8b-motion="rise">{why.h}</h2>
          <p className="m-text-5 ab-copy" data-8b-motion="ink" data-8b-split="words">{why.p}</p>
          <Link className="m-link" to="/contact"><span className="m-link__label">Start a conversation</span>{ARROW}</Link>
        </div>
        <div className="ab-collage" data-8b-motion="arrive" data-8b-enter="85%">
          <div className="ab-collage__inner" data-8b-items=":scope > figure">
            <figure className="ab-shot ab-shot--main">
              <img src={hires(shotDesk.img.src, 1000, 667)} width="1000" height="667" alt={shotDesk.img.alt} loading="lazy" />
            </figure>
            <figure className="ab-shot ab-shot--inset">
              <img src={hires(shotLaugh.img.src, 520, 693)} width="520" height="693" alt={shotLaugh.img.alt} loading="lazy" />
            </figure>
          </div>
        </div>
      </section>

      {/* 02 — founder-led structure, photograph on the left at desktop */}
      <section className="ab-founder" id="organised" aria-labelledby="org-title">
        <div className="ab-founder__text">
          <p className="m-text-6 ab-label">02 · Structure</p>
          <h2 className="m-text-4" id="org-title" data-8b-motion="rise">{org.h}</h2>
          <p className="m-text-5 ab-copy" data-8b-motion="ink" data-8b-split="words">{org.p}</p>
          <p className="ab-sign m-text-6">
            <strong>Ali Hassan</strong>
            <span>Founder — owns delivery and stays in the work</span>
          </p>
        </div>
        <figure className="ab-shot ab-founder__media" data-8b-motion="iris" data-8b-enter="85%">
          <img src={hires(shotTeam.img.src, 1000, 667)} width="1000" height="667" alt={shotTeam.img.alt} loading="lazy" />
        </figure>
      </section>

      {/* 03 — the six client promises as cards */}
      <section className="ab-promises" id="expect" aria-labelledby="expect-title">
        <div className="ab-promises__head">
          <p className="m-text-6 ab-label">03 · Promises</p>
          <h2 className="m-text-4" id="expect-title" data-8b-motion="rise">{expect.h}</h2>
          <p className="m-text-5 ab-copy" data-8b-motion="ink" data-8b-split="words">{expect.p}</p>
        </div>
        <div data-8b-motion="arrive" data-8b-enter="85%">
          <ul className="ab-cards" data-8b-items=":scope > li">
            {content.expectations.map((item, index) => (
              <li className="ab-card" key={item.title}>
                <span className="m-text-6 ab-card__num">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="m-text-7">{item.title}</h3>
                <p className="m-text-6 ab-card__place">{item.place}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04 — the team, as a rail of lanyard badges (hover to bring one
          forward, drag it down, click to flip to the bio/contact side) */}
      <section className="ab-team" id="team" aria-labelledby="team-title">
        <div className="ab-team__head">
          <p className="m-text-6 ab-label">04 · Team</p>
          <h2 className="m-text-4" id="team-title" data-8b-motion="rise">The people behind every project</h2>
          <p className="m-text-5 ab-copy" data-8b-motion="ink" data-8b-split="words">
            A six-person studio, founder-led and deliberately small — the people who scope the work are the people who build it.
          </p>
        </div>
        <div className="ab-team__rail" data-8b-motion="rise" data-8b-enter="85%">
          <TeamLanyardRail items={TEAM} />
        </div>
      </section>

      <section className="ab-profile" aria-labelledby="founder-name">
        <div>
          <p className="ab-label">Founder &amp; CEO</p>
          <h2 id="founder-name">Ali Hassan</h2>
        </div>
        <p>Ali scopes each project with the client and reviews the final build with the team. As a Level 2 seller on Fiverr, he has delivered 50+ projects and earned a 5.0 client rating.</p>
        <ExternalLink href="https://www.fiverr.com/hassanali1206">View Fiverr profile <span aria-hidden="true">&#8599;</span></ExternalLink>
      </section>

      {/* the closing band, styled like the case-studies poster close: the
          invitation on the left over the blue-to-navy wash, with three studio
          photographs fanned to the right under a glass chip naming the set
          (the stack is desktop-only, exactly like the case-studies close). */}
      <PageCta
        className="pg-cta--cs"
        title="Have a question this page did not answer?"
        text="Send it over — every message is read by the team."
      >
        <div className="pg-cta__stack" data-8b-motion="arrive" data-8b-items=":scope > *" aria-hidden="true">
          <img className="pg-cta__shot pg-cta__shot--a" src={hires(shotDesk.img.src, 800, 550)} alt="" loading="lazy" />
          <img className="pg-cta__shot pg-cta__shot--b" src={hires(shotLaugh.img.src, 800, 550)} alt="" loading="lazy" />
          <img className="pg-cta__shot pg-cta__shot--c" src={hires(shotTeam.img.src, 800, 550)} alt="" loading="lazy" />
          <span className="pg-cta__chip">In the studio</span>
        </div>
      </PageCta>
    </>
  );
}
