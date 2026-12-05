import { Outlet } from "react-router-dom";
import SiteHeader from "./SiteHeader.jsx";
import SiteFooter from "./SiteFooter.jsx";

export default function MainLayout() {
  return (
    <div className="site-layout">
      <SiteHeader />
      <Outlet />
      <SiteFooter />
    </div>
  );
}
