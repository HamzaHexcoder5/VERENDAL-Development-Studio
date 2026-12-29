import ExternalLink from './ExternalLink.jsx';

const profiles = [
  ['Facebook', 'facebook.com', import.meta.env.VITE_FACEBOOK_URL || 'https://www.facebook.com/Verendal/', 'M14 22V13h3l1-4h-4V7q0-2 2-2h2V2h-4Q10 2 10 7v2H7v4h3v9z'],
  ['Instagram', 'instagram.com', import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/verendal.official/', 'M8 2h8q6 0 6 6v8q0 6-6 6H8q-6 0-6-6V8q0-6 6-6M8 4q-4 0-4 4v8q0 4 4 4h8q4 0 4-4V8q0-4-4-4zM12 7a5 5 0 1 0 .01 10A5 5 0 0 0 12 7M12 9a3 3 0 1 0 .01 6A3 3 0 0 0 12 9M18 5a1.3 1.3 0 1 0 .01 2.6A1.3 1.3 0 0 0 18 5'],
  ['YouTube', 'youtube.com', import.meta.env.VITE_YOUTUBE_URL || 'https://www.youtube.com/@Verendal-f5p', 'M5 4h14q4 0 4 4v8q0 4-4 4H5q-4 0-4-4V8q0-4 4-4M10 8v8l6-4z'],
  ['LinkedIn', 'linkedin.com', import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/company/verendal/', 'M3 9h4v12H3zM5 3a2 2 0 1 0 .01 4A2 2 0 0 0 5 3M10 9h4v2c3-4 8-3 8 3v7h-4v-7c0-3-4-3-4 0v7h-4z'],
];

export default function Channels() {
  return (
    <div className="m-text-6 channels">
      <a className="m-link-2" href="tel:+923256636057">+92-3256636057</a>
      <ExternalLink className="channels__whatsapp" href="https://wa.me/923256636057" aria-label="WhatsApp" title="WhatsApp">
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path fill="none" stroke="currentColor" strokeWidth="1.8" d="M3 21l1.4-5a9 9 0 1 1 3.5 3.5Z"/>
            <path fill="currentColor" d="M8 7q-2 1-1 4 2 5 8 6 2 0 2-2l-3-1.6-1.2 1.1q-2.5-1.2-3.4-3.4L10.5 10 9 7Z"/>
          </svg>
        WhatsApp
      </ExternalLink>
    </div>
  );
}

export function SocialLinks() {
  return (
    <nav aria-label="Social media" className="channels__icons">
      <span>Follow us</span>
      {profiles.map(([name, domain, href, path]) => {
        if (!href) return null;
        let url;
        try { url = new URL(href); } catch { return null; }
        if (!['https://' + domain, 'https://www.' + domain].includes(url.origin) ||
            url.username || url.password || !/^\/[a-z0-9_@.-]+/i.test(url.pathname)) return null;
        return (
          <ExternalLink key={name} href={url.href} aria-label={name} title={name}>
            <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" fillRule="evenodd" d={path} />
            </svg>
          </ExternalLink>
        );
      })}
    </nav>
  );
}
