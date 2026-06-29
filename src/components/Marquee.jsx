import { marqueeItems } from '../data'

export default function Marquee() {
  // Duplicated track for a seamless loop.
  const loop = [...marqueeItems, ...marqueeItems]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {loop.map((item, i) => (
          <span className="marquee__item" key={i}>
            <span className="marquee__sep" />
            <span className="marquee__text">{item}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
