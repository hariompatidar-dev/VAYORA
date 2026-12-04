import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import BrandMark from '../common/BrandMark.jsx'
import { siteNavigation } from '../../data/navigation.js'

function SiteNavigationLink({ href, children, ...props }) {
  return href === '/destinations' || href === '/packages'
    ? <Link to={href} {...props}>{children}</Link>
    : <a href={href} {...props}>{children}</a>
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header" id="top">
      <div className="site-header__inner mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-12">
        <BrandMark inverse href="/" />
        <nav className="desktop-nav" aria-label="Main navigation">
          {siteNavigation.map(({ label, href }) => <SiteNavigationLink href={href} key={label}>{label}</SiteNavigationLink>)}
        </nav>
        <a className="header-cta" href="/#plan">Plan your escape <ArrowUpRight size={15} /></a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            {siteNavigation.map(({ label, href }) => <SiteNavigationLink href={href} key={label} onClick={closeMenu}>{label}</SiteNavigationLink>)}
            <a href="/#plan" onClick={closeMenu}>Plan your escape <ArrowUpRight size={16} /></a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
