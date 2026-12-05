import { Compass } from "lucide-react";
import { Link } from "react-router-dom";

export default function BrandMark({ inverse = false, href = "#top" }) {
  return (
    <Link
      className={`brand ${inverse ? "brand--inverse" : ""}`}
      to={href}
      aria-label="Vayora home"
    >
      <span className="brand__copy">
        <span className="brand__name">VAYORA</span>
      </span>
    </Link>
  );
}
