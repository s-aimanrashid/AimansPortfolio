export default function Chips({ items }) {
  if (!items?.length) return null
  return (
    <div className="chips">
      {items.map((t, i) => <span className="chip" key={t} style={{ '--i': i }}>{t}</span>)}
    </div>
  )
}
