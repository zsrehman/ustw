// Full-width, unmasked hero banner — the supplied US Technology World
// artwork shown as a contained, bordered graphic rather than blended into
// the background. This is the homepage's LCP image, so it's not lazy-loaded.
export default function HeroBanner() {
  return (
    <div className="hero-banner">
      <picture>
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
          sizes="(max-width: 960px) 100vw, 1240px"
        />
        <img
          src="/images/hero-artwork-1200.png"
          srcSet="/images/hero-artwork-1200.png 1200w, /images/hero-artwork.png 1600w"
          sizes="(max-width: 960px) 100vw, 1240px"
          width="1600"
          height="800"
          alt=""
          fetchpriority="high"
          decoding="async"
        />
      </picture>
    </div>
  )
}
