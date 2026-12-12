import { Link } from 'react-router-dom';
import { ArrowRight } from './Icons.jsx';

// Image-led card: photograph on top,
// copy below, zoom and lift on hover. Used for related disciplines and for the
// supporting links inside a service page.
export default function ServiceCard({ to, image, title, description, index, cta = 'Explore', tone = 'dark' }) {
  const dark = tone === 'dark';

  return (
    <Link
      to={to}
      className={`group flex h-full flex-col overflow-hidden rounded-panel border transition-all duration-500 hover:-translate-y-1.5 ${
        dark
          ? 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.05]'
          : 'border-line bg-white hover:border-deep/20 hover:shadow-[0_24px_60px_-32px_rgba(0,13,29,0.35)]'
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        {index ? (
          <span
            className={`absolute left-4 top-4 rounded-full px-2.5 py-1 font-display text-[11px] font-semibold tracking-[0.14em] ${
              dark ? 'bg-deep/70 text-white/80' : 'bg-white/85 text-deep/70'
            }`}
          >
            {index}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3
          className={`font-display text-[clamp(1.2rem,1.6vw,1.5rem)] font-bold leading-tight tracking-[-0.02em] ${
            dark ? 'text-white' : 'text-deep'
          }`}
        >
          {title}
        </h3>
        <p className={`mt-2.5 flex-1 text-[14.5px] leading-relaxed ${dark ? 'text-white/55' : 'text-muted'}`}>{description}</p>
        <span
          className={`mt-5 inline-flex items-center gap-2 text-[13.5px] font-semibold ${
            dark ? 'text-white' : 'text-deep'
          }`}
        >
          {cta}
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
