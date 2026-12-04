import { ArrowRight, Instagram, MoveUpRight } from 'lucide-react'
import BrandMark from '../common/BrandMark.jsx'

export default function SiteFooter() {
  return (
    <footer className="site-footer" id="journal">
      <div className="footer-main mx-auto max-w-7xl px-6 lg:px-12">
        <div className="footer-intro">
          <p className="eyebrow eyebrow--gold">THE WORLD IS WIDE OPEN</p>
          <h2>Let’s find your<br /><em>somewhere.</em></h2>
          <a className="footer-link" href="/#plan">Start a conversation <ArrowRight size={18} /></a>
        </div>
        <div className="footer-side">
          <BrandMark inverse href="/" />
          <p>Thoughtful journeys for the curious at heart. Made with care, wherever you’re headed.</p>
          <a href="https://www.instagram.com/" aria-label="Instagram" className="social-link"><Instagram size={17} /><span>Follow along</span><MoveUpRight size={13} /></a>
        </div>
      </div>
      <div className="footer-bottom mx-auto max-w-7xl px-6 lg:px-12">
        <span>© {new Date().getFullYear()} Vayora Travel</span>
        <span>Discover the world your way.</span>
        <div><a href="/#top">Privacy</a><a href="/#top">Terms</a></div>
      </div>
    </footer>
  )
}
