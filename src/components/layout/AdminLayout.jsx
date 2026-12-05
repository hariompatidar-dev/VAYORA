import { NavLink, Outlet, Link } from "react-router-dom";
import { ArrowUpRight, LayoutDashboard, LogOut } from "lucide-react";
import BrandMark from "../common/BrandMark.jsx";
import { adminNavigation } from "../../data/navigation.js";
import { useAuth } from "../../hooks/useAuth.js";

export default function AdminLayout() {
  const { user, signOut } = useAuth();

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <BrandMark href="/" />
        <p className="admin-sidebar__label">WORKSPACE</p>
        <nav aria-label="Admin navigation">
          {adminNavigation.map(({ label, href }) => (
            <NavLink
              to={href}
              end
              key={href}
              className={({ isActive }) =>
                `admin-nav-link${isActive ? " is-active" : ""}`
              }
            >
              <LayoutDashboard size={17} strokeWidth={1.7} />
              {label}
            </NavLink>
          ))}
        </nav>
        <Link className="admin-sidebar__site" to="/">
          View Vayora <ArrowUpRight size={15} />
        </Link>
      </aside>
      <div className="admin-content">
        <header className="admin-topbar">
          <span>VAYORA / ADMIN</span>
          <div className="admin-topbar__user">
            <span>{user?.name || "Demo administrator"}</span>
            <button type="button" onClick={signOut} aria-label="Sign out">
              <LogOut size={16} />
            </button>
          </div>
        </header>
        <main className="admin-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
