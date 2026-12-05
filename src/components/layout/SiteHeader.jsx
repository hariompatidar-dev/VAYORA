import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import BrandMark from "../common/BrandMark.jsx";
import { siteNavigation } from "../../data/navigation.js";

const isPathActive = (pathname, href) =>
  pathname === href || pathname.startsWith(`${href}/`);

function NavigationItem({
  item,
  pathname,
  openDropdown,
  setOpenDropdown,
  closeNavigation,
  mobile = false,
}) {
  const hasChildren = Boolean(item.children?.length);
  const dropdownOpen = openDropdown === item.label;
  const itemActive = hasChildren
    ? item.children.some((child) => isPathActive(pathname, child.href))
    : isPathActive(pathname, item.href) ||
      item.activePaths?.some((path) => isPathActive(pathname, path));

  if (!hasChildren) {
    return (
      <NavLink
        className={({ isActive }) =>
          `site-nav-link${isActive || itemActive ? " is-active" : ""}`
        }
        to={item.href}
        onClick={closeNavigation}
      >
        {item.label}
      </NavLink>
    );
  }

  return (
    <div
      className={`nav-dropdown${dropdownOpen ? " is-open" : ""}${itemActive ? " is-active" : ""}`}
    >
      <button
        type="button"
        className={`site-nav-link nav-dropdown__trigger${itemActive ? " is-active" : ""}`}
        aria-haspopup="true"
        aria-expanded={dropdownOpen}
        aria-controls={`${mobile ? "mobile-" : ""}menu-${item.label.toLowerCase().replaceAll(" ", "-")}`}
        onClick={() => setOpenDropdown(dropdownOpen ? null : item.label)}
      >
        {item.label}
        <ChevronDown size={13} aria-hidden="true" />
      </button>
      <div
        className={`nav-dropdown__menu${mobile ? " nav-dropdown__menu--mobile" : ""}`}
        id={`${mobile ? "mobile-" : ""}menu-${item.label.toLowerCase().replaceAll(" ", "-")}`}
        hidden={!dropdownOpen}
      >
        {item.children.map((child) => (
          <NavLink
            key={child.href}
            to={child.href}
            className={({ isActive }) =>
              `nav-dropdown__link${isActive || isPathActive(pathname, child.href) ? " is-active" : ""}`
            }
            onClick={closeNavigation}
          >
            {child.label}
            <ArrowUpRight size={14} aria-hidden="true" />
          </NavLink>
        ))}
      </div>
    </div>
  );
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  const closeNavigation = () => {
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  useEffect(() => {
    closeNavigation();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen && !openDropdown) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeNavigation();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen, openDropdown]);

  return (
    <header
      className={`site-header ${isHome ? "site-header--home" : "site-header--interior"}`}
      id="top"
    >
      <div className="site-header__inner mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-12">
        <BrandMark inverse={isHome} href="/" />
        <nav className="desktop-nav" aria-label="Main navigation">
          {siteNavigation.map((item) => (
            <NavigationItem
              key={item.label}
              item={item}
              pathname={pathname}
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
              closeNavigation={closeNavigation}
            />
          ))}
        </nav>
        <Link className="header-cta" to="/auth/register">
          Plan your journey <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => {
            setMenuOpen((open) => !open);
            setOpenDropdown(null);
          }}
        >
          {menuOpen ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <Menu size={22} aria-hidden="true" />
          )}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            {siteNavigation.map((item) => (
              <NavigationItem
                key={item.label}
                item={item}
                pathname={pathname}
                openDropdown={openDropdown}
                setOpenDropdown={setOpenDropdown}
                closeNavigation={closeNavigation}
                mobile
              />
            ))}
            <Link
              className="mobile-nav__cta"
              to="/auth/register"
              onClick={closeNavigation}
            >
              Plan your journey <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
