import { Link } from 'react-router-dom'
import { ArrowDown, Compass, SlidersHorizontal } from 'lucide-react'
import PackageFilters from '../components/PackageFilters.jsx'
import PackageGrid from '../components/PackageGrid.jsx'
import PackageSearch from '../components/PackageSearch.jsx'
import PackageSort from '../components/PackageSort.jsx'
import { packages } from '../data/packages.js'
import usePackageFilters from '../hooks/usePackageFilters.js'
import { destinations } from '../../destinations/data/destinations.js'
import './packages.css'

const destinationById = Object.fromEntries(destinations.map((destination) => [destination.id, destination]))
const packagesWithDestination = packages.map((item) => ({ ...item, destinationName: destinationById[item.destinationId]?.name }))

export default function PackagesPage() {
  const discovery = usePackageFilters(packagesWithDestination)
  const activeFilters = Object.values(discovery.filters).filter((value) => value !== 'all').length + Number(Boolean(discovery.query))

  return (
    <main className="packages-page">
      <section className="packages-hero" aria-labelledby="packages-title">
        <div className="packages-hero-shade" />
        <div className="packages-hero-content mx-auto max-w-7xl px-6 lg:px-12">
          <p className="package-kicker"><span /> JOURNEYS, THOUGHTFULLY PUT TOGETHER</p>
          <h1 id="packages-title">A little more<br />room to <em>wander.</em></h1>
          <p className="packages-hero-description">Small-group journeys and considered escapes, made for the way you want to see the world.</p>
          <PackageSearch value={discovery.query} onChange={discovery.setQuery} />
          <a className="packages-scroll" href="#journey-discovery">Find your journey <ArrowDown size={14} /></a>
        </div>
        <p className="packages-hero-caption">LOCAL KNOWLEDGE. ROOM FOR THE UNEXPECTED.</p>
      </section>

      <section className="package-discovery" id="journey-discovery">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="package-intro-row">
            <div><p className="package-kicker">THE JOURNEY IS YOURS</p><h2>Go a little deeper.</h2></div>
            <p>Each itinerary leaves space for the good things that happen between the plans.</p>
          </div>
          <div className="package-results-layout">
            <PackageFilters filters={discovery.filters} onChange={discovery.setFilters} onClear={discovery.clearFilters} />
            <div className="package-results">
              <div className="package-results-toolbar">
                <p><span>{discovery.visiblePackages.length}</span> journeys to explore</p>
                <div className="package-results-controls">
                  {activeFilters > 0 && <button className="package-clear-mobile" type="button" onClick={discovery.clearFilters}><SlidersHorizontal size={14} /> Clear {activeFilters}</button>}
                  <PackageSort value={discovery.sortBy} onChange={discovery.setSortBy} />
                </div>
              </div>
              <PackageGrid packages={discovery.visiblePackages} destinationById={destinationById} />
            </div>
          </div>
          <div className="packages-endnote"><Compass size={17} /><p>Looking for a place before a plan? <Link to="/destinations">Explore all destinations</Link></p></div>
        </div>
      </section>
    </main>
  )
}
