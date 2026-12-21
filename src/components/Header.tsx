import { Leaf, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">

        <Link to="/" className="logo">
          <div className="logo-icon">
            <Leaf size={25} />
          </div>

          <div className="logo-text">
            <h2>EIA PORTAL</h2>
            <span>Environmental Assessment</span>
          </div>
        </Link>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav active" : "nav"}>
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>

          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>

          <Link
            to="/screening"
            className="nav-button"
            onClick={() => setMenuOpen(false)}
          >
            Start Screening
          </Link>
        </nav>

      </div>
    </header>
  );
}