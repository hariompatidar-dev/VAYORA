import { Compass } from 'lucide-react'

export default function BrandMark({ inverse = false, href = '#top' }) {
  return (
    <a className={`brand ${inverse ? 'brand--inverse' : ''}`} href={href} aria-label="Vayora home">
      <span className="brand__icon"><Compass size={27} strokeWidth={1.5} /></span>
      <span className="brand__copy">
        <span className="brand__name">vayora</span>
        <span className="brand__tagline">DISCOVER THE WORLD YOUR WAY</span>
      </span>
    </a>
  )
}
