/* Industries coverage — "Where we work". The five markets are shown as a
   live working-rhythm strip: every market keeps its own local clock, its own time
   zone and its own position in the day, so the section states the point it is
   making (async across time zones) instead of only describing it.

   The heading sits on the page; the quoted block — intro, the Coverage /
   05 markets label, the five clock cells and the Sialkot base row — lives
   inside one rounded card, inset on the same edge padding the heading uses,
   so the card and the copy above it start on the same line. */

import { useEffect, useState } from 'react';
import Reveal from '../services/Reveal.jsx';

const EDGE = 'px-5 sm:px-8 xl:px-10';
const INNER = 'px-5 sm:px-7 lg:px-8';

const MARKETS = [
  { name: 'United States', code: 'US', zone: 'America/New_York' },
  { name: 'United Kingdom', code: 'UK', zone: 'Europe/London' },
  { name: 'Europe', code: 'EU', zone: 'Europe/Berlin' },
  { name: 'Australia', code: 'AU', zone: 'Australia/Sydney' },
  { name: 'Canada', code: 'CA', zone: 'America/Toronto' },
];

const BASE = { name: 'Sialkot', zone: 'Asia/Karachi' };

const DAY_START = 6 / 24; // 06:00 local — start of the shaded day band
const DAY_END = 20 / 24; // 20:00 local — end of the shaded day band

const pad = (value) => String(value).padStart(2, '0');

// Formatters are cached per zone: creating one every second across six zones
// is real work on the main thread for a value that never changes shape.
const clockCache = new Map();
const zoneCache = new Map();

function clockFor(zone) {
  if (!clockCache.has(zone)) {
    clockCache.set(
      zone,
      new Intl.DateTimeFormat('en-GB', {
        timeZone: zone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23',
      }),
    );
  }
  return clockCache.get(zone);
}

function zoneFor(zone) {
  if (!zoneCache.has(zone)) {
    zoneCache.set(
      zone,
      new Intl.DateTimeFormat('en-GB', { timeZone: zone, timeZoneName: 'short' }),
    );
  }
  return zoneCache.get(zone);
}

function read(zone, date) {
  try {
    const parts = clockFor(zone).formatToParts(date);
    const get = (type) => Number(parts.find((part) => part.type === type)?.value ?? 0);
    const hour = get('hour');
    const minute = get('minute');
    const second = get('second');
    const name =
      zoneFor(zone)
        .formatToParts(date)
        .find((part) => part.type === 'timeZoneName')?.value ?? '';

    return {
      label: `${pad(hour)}:${pad(minute)}:${pad(second)}`,
      zone: name,
      pos: ((hour + minute / 60) / 24) * 100,
    };
  } catch {
    return { label: '--:--:--', zone: '', pos: 0 };
  }
}

function ClockCell({ market, index, now }) {
  const time = read(market.zone, now);
  const dayWidth = ((DAY_END - DAY_START) * 100).toFixed(3);

  return (
    <li className={`group relative bg-white py-7 transition-colors duration-500 hover:bg-fog ${INNER}`}>
      <div className="flex items-center justify-between gap-3">
        <span className="font-display text-[9.5px] font-semibold tabular-nums tracking-[0.18em] text-accent-deep">
          {pad(index + 1)}
        </span>
        <span className="font-display text-[8.5px] font-semibold uppercase tracking-[0.18em] text-deep/30 transition-colors duration-300 group-hover:text-accent-deep">
          {market.code}
        </span>
      </div>

      <p className="mt-3 font-display text-[clamp(1rem,1.2vw,1.15rem)] font-bold leading-tight tracking-[-0.025em] text-deep">
        {market.name}
      </p>
      <p className="mt-1 truncate font-mono text-[10.5px] tracking-tight text-muted">
        {market.zone}
      </p>

      <div className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <time
          className="font-display text-[clamp(1.35rem,1.9vw,1.75rem)] font-bold leading-none tabular-nums tracking-[-0.045em] text-deep"
          dateTime={now.toISOString()}
        >
          {time.label}
        </time>
        <span className="font-display text-[9.5px] font-semibold uppercase tracking-[0.14em] text-accent-deep">
          {time.zone}
        </span>
      </div>

      <div className="relative mt-4 h-2.5 overflow-hidden rounded-full bg-deep/[0.05]">
        <span
          aria-hidden="true"
          className="absolute inset-y-0 rounded-full bg-accent/15"
          style={{ left: `${DAY_START * 100}%`, width: `${dayWidth}%` }}
        />
        <span aria-hidden="true" className="vx-ticks absolute inset-0 opacity-70" />
        <span
          aria-hidden="true"
          className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_0_3px_rgba(12,114,245,0.18)] transition-[left] duration-1000 ease-linear"
          style={{ left: `${time.pos}%` }}
        />
      </div>

      <p className="mt-2 font-display text-[8.5px] font-semibold uppercase tracking-[0.18em] text-deep/35">
        Now · 24h
      </p>
    </li>
  );
}

export default function IndustriesCoverage() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const base = read(BASE.zone, now);

  return (
    <section className="relative overflow-hidden bg-fog text-deep" aria-labelledby="coverage-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(46%_42%_at_100%_0%,rgba(12,114,245,0.08),transparent_72%)]"
      />

      <div className="relative">
        {/* Tight top padding so the white band under the dark hero reads as a
            deliberate hand-off, not an empty gap — the eyebrow sits close
            enough to the seam to feel attached to it. Kept deliberately short
            (18–28px) so almost nothing of the light band shows between the
            hero's bottom edge and the accent rule. */}
        <div className={`pt-[clamp(18px,1.8vw,28px)] ${EDGE}`}>
          <Reveal className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)] lg:items-end lg:gap-16">
            <div>
              <span
                aria-hidden="true"
                className="mb-5 block h-px w-16 bg-gradient-to-r from-accent to-accent/0"
              />
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-deep">
                Where we work
              </p>
              <h2
                id="coverage-title"
                className="mt-4 max-w-[15ch] font-display text-[clamp(2.1rem,4vw,3.4rem)] font-bold leading-[0.94] tracking-[-0.04em] text-balance"
              >
                Five markets. One working rhythm<span className="text-accent">.</span>
              </h2>
              <p className="mt-5 max-w-[42ch] text-[15.5px] leading-relaxed text-muted">
                Most collaboration runs asynchronously, with scheduled calls across time zones.
              </p>
            </div>

            <div className="lg:w-full lg:justify-self-end">
              <div className="flex items-end justify-between gap-8">
                {/* A compact coverage index so the wide right column carries
                    the five markets instead of empty paper — the section then
                    reads complete beside the statement, and the row gains the
                    little extra height the light band was missing. */}
                <div className="hidden min-w-0 lg:block">
                  <p className="font-display text-[9px] font-semibold uppercase tracking-[0.2em] text-deep/40">
                    Coverage
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 font-display text-[10.5px] font-semibold uppercase tracking-[0.16em] text-deep/55">
                    {MARKETS.map((market) => (
                      <li key={market.code} className="flex items-center gap-2">
                        <span aria-hidden="true" className="size-1 rotate-45 border border-deep/25" />
                        {market.code}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex shrink-0 items-end gap-5">
                  <p className="font-display text-[clamp(4rem,6vw,5.4rem)] font-bold leading-[0.8] tracking-[-0.06em] text-deep/12">
                    05
                  </p>
                  <div className="pb-1">
                    <p className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-deep/70">
                      Markets
                    </p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-muted">Working worldwide</p>
                  </div>
                </div>
              </div>
              <p className="mt-6 h-px w-full bg-line" aria-hidden="true" />
            </div>
          </Reveal>
        </div>

        <Reveal
          delay={90}
          className={`pb-[clamp(40px,4vw,56px)] pt-7 lg:pt-10 ${EDGE}`}
        >
          <div className="overflow-hidden rounded-card border border-line bg-white shadow-[0_44px_100px_-72px_rgba(13,29,53,0.45)]">
            <div
              className={`flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b border-line py-7 ${INNER}`}
            >
              <p className="max-w-[64ch] text-[15.5px] leading-relaxed text-deep/75">
                We work with businesses in the United States, United Kingdom, Europe, Australia and
                Canada. Each sector below lists the systems we are typically asked to design, build or
                improve.
              </p>
              <p className="flex shrink-0 items-center gap-3 font-display text-[9px] font-semibold uppercase tracking-[0.2em] text-deep/45">
                Coverage
                <span aria-hidden="true" className="size-1 rotate-45 border border-deep/25" />
                05 markets
              </p>
            </div>

            <ol className="grid gap-px bg-line sm:grid-cols-2 sm:[&>li:last-child]:col-span-2 lg:grid-cols-5 lg:[&>li:last-child]:col-span-1">
              {MARKETS.map((market, index) => (
                <ClockCell key={market.name} market={market} index={index} now={now} />
              ))}
            </ol>

            <div
              className={`flex flex-wrap items-center justify-between gap-4 border-t border-line bg-fog py-5 ${INNER}`}
            >
              <p className="flex items-center gap-2.5 font-display text-[9.5px] font-semibold uppercase tracking-[0.2em] text-deep/60">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(12,114,245,0.7)]"
                />
                Sialkot · Working worldwide
              </p>
              <p className="flex items-baseline gap-2">
                <time
                  className="font-display text-[14px] font-bold tabular-nums tracking-[-0.02em] text-deep"
                  dateTime={now.toISOString()}
                >
                  {base.label}
                </time>
                <span className="font-display text-[9.5px] font-semibold uppercase tracking-[0.16em] text-accent-deep">
                  {base.zone || 'PKT'}
                </span>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
