
import { useState } from 'react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { label: 'Kezdőlap', href: '#home' },
    { label: 'Szolgáltatások', href: '#services' },
    { label: 'Bemutatkozás', href: '#about' },
    { label: 'Referenciák', href: '#references' },
    { label: 'Kapcsolat', href: '#contact' },
  ];

  return (
    <nav className="navbar navbar-expand-lg navbar-custom sticky-top">
      <div className="container">

        {/* Brand */}
        <a
          className="navbar-brand d-flex align-items-center gap-2"
          href="#home"
          onClick={closeMenu}
        >
<img
  src="images/main-logo.png"
  alt="Bobál Kornél Villanyszerelés"
  className="brand-logo"
/>

          <span className="brand-text">
            <strong>BOBÁL KORNÉL</strong>
            <small>E.V. VILLANYSZERELÉS</small>
          </span>
        </a>

        {/* Mobile toggle */}
        <button
          className="navbar-toggler"
          type="button"
          aria-label="Navigáció megnyitása"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation */}
        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

            {navLinks.map((link) => (
              <li className="nav-item" key={link.href}>
                <a
                  className="nav-link"
                  href={link.href}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}

            <li className="nav-item ms-lg-2">
              <a
                href="tel:+36300000000"
                className="btn btn-yellow navbar-cta"
              >
                <span>Hívjon bizalommal</span>
                <span>↗</span>
              </a>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
