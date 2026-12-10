export default function Chips({ items }) {
  if (!items?.length) return null
  return (
    <div className="chips">
      {items.map(t => <span className="chip" key={t}>{t}</span>)}
    </div>
  )
}
