/* logo: the approved VERENDAL lockup (V symbol + outlined wordmark, no tagline)
   from VERENDAL_BRAND_KIT_FINAL_v2.0. Every header use goes through this
   component so the artwork is never retyped, recoloured, stretched or cropped. */

const SOURCE = {
  dark: { src: '/assets/verendal-wordmark-for-dark-bg.svg', ratio: 568 / 140 },
  light: { src: '/assets/verendal-wordmark-for-light-bg.svg', ratio: 568 / 140 },
};

export default function Logo({ variant = 'dark', height = 30, alt = 'Verendal' }) {
  const asset = SOURCE[variant] ?? SOURCE.dark;
  return (
    <img
      className="brand-logo"
      src={asset.src}
      alt={alt}
      height={height}
      width={Math.round(height * asset.ratio)}
      decoding="async"
    />
  );
}
