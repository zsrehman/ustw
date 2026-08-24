// Renders the supplied US Technology World brand artwork as the dominant
// hero visual, blended into the dark page background with a mask so there
// is no visible rectangular image boundary. This is the homepage's LCP
// image, so it is not lazy-loaded and is served with fetchpriority="high".
export default function HeroArt() {
  return (
    <div className="hero-visual">
      <div className="hero-trace hero-trace-1" aria-hidden="true"></div>
      <div className="hero-trace hero-trace-2" aria-hidden="true"></div>
      <div className="hero-trace-dot" aria-hidden="true"></div>
      <picture>
        {/* dedicated mobile crop, centered on the emblem — not the desktop
            image scaled down, so the wordmark stays legible at phone width */}
        <source
          media="(max-width: 767px)"
          type="image/webp"
          srcSet="/images/hero-artwork-mobile.webp"
        />
        <source
          media="(max-width: 767px)"
          srcSet="/images/hero-artwork-mobile.png"
        />
        <source
          type="image/webp"
          srcSet="/images/hero-artwork-1200.webp 1200w, /images/hero-artwork.webp 1600w"
          sizes="(max-width: 960px) 100vw, 50vw"
        />
        <img
          className="hero-art"
          src="/images/hero-artwork-1200.png"
          srcSet="/images/hero-artwork-1200.png 1200w, /images/hero-artwork.png 1600w"
          sizes="(max-width: 960px) 100vw, 50vw"
          width="1600"
          height="800"
          alt=""
          fetchpriority="high"
          decoding="async"
        />
      </picture>
      <div className="hero-art-glow" aria-hidden="true"></div>
    </div>
  )
}
