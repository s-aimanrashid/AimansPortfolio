// Endless scrolling strip of items (MotionSites-style ticker). Pure CSS.
export default function Marquee({ items }) {
  const row = items.map(t => <span className="mq-item" key={t}>{t}<i>✦</i></span>)
  return (
    <div className="marquee" aria-label={items.join(', ')}>
      <div className="mq-track" aria-hidden="true">{row}{row}</div>
    </div>
  )
}
