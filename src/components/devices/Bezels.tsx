// Apple's Product Bezels, drawn over the live screens. Each frame is a
// <picture> so the browser fetches only the one it shows: the black iPhone
// in dark mode, the silver one in light. The iPhone loads at once, since the
// hero phones are the first thing on the page; the Mac waits until it's near.

const BASE = import.meta.env.BASE_URL

export function IPhoneBezel() {
  return (
    <picture>
      <source media="(prefers-color-scheme: dark)" srcSet={`${BASE}devices/iphone-18-pro-black.webp`} />
      <img className="bezel" src={`${BASE}devices/iphone-18-pro-silver.webp`} alt="" decoding="async" />
    </picture>
  )
}

export function MacBezel() {
  return (
    <img className="bezel" src={`${BASE}devices/macbook-pro-14-space-black.webp`} alt="" loading="lazy" decoding="async" />
  )
}
